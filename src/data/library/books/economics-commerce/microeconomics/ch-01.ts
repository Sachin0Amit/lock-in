import type { Chapter, Lesson } from '../../../types'

/**
 * Microeconomics — Chapter 1: Preferences and Utility
 *
 * LESSONS WRITTEN: 1.1 The Axioms Read, 1.2 Utility’s Ordinal Honesty, 1.3 Indifference Geometry, 1.4 The Budget Line, 1.5 Introductory Microeconomics: Introduction, Theory of Consumer Behaviour
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'micro-the-axioms-read',
  number: '1.1',
  title: 'The Axioms Read',
  concepts: [
    'the consumer problem: wants, income and prices',
    'bundles and the consumption set',
    'weak preference relation',
    'strict preference and indifference derived from weak preference',
    'completeness axiom',
    'transitivity axiom and the money pump',
    'monotonicity: more is better',
    'choice as a well-defined maximisation problem',
  ],
  objectives: [
    'State the consumer problem formally: choose the best bundle the budget set allows, given prices and income.',
    'Define weak preference and derive strict preference and indifference from it.',
    'State completeness, transitivity and monotonicity in words and symbols, and test each on concrete two-good bundles.',
    'Recount the money pump argument against intransitive preferences and price a full lap of it.',
    'Explain what the three axioms jointly buy: a well-defined maximisation problem over the budget set.',
  ],
  prerequisites: [],
  blocks: [
    {
      kind: 'para',
      text: 'Every economics course tells one story: a consumer with wants, an income that will not stretch, and prices that decide how far it stretches. Foundation Economics, the first book on this shelf, made a first pass at demand and the consumer\'s problem — the demand curve, the everyday arithmetic of a budget. This book restarts the story at the foundations: the same problem, now written as formal mathematics with axioms, symbols and proofs.',
    },
    {
      kind: 'para',
      text: 'The plan is short to state and long to do honestly. First, the choice is pinned down: which objects the consumer chooses among, and what limits the choice. Then one primitive — the preference relation — ranks those objects. Finally, three axioms are read the way one reads a contract: what each says, what each buys, and where real consumers wobble. Throughout, the world has two goods: food $F$ and entertainment $E$, measured in units per week.',
    },
    {
      kind: 'heading',
      text: 'The Consumer Problem, Stated Formally',
    },
    {
      kind: 'para',
      text: 'The objects of choice are **bundles**. A bundle is a complete listing of quantities, one for each good: here a pair $x = (F, E)$, so $(3, 2)$ means 3 units of food and 2 units of entertainment per week. The **consumption set** collects every conceivable bundle; since negative consumption is not on the menu, it is the set of pairs with $F \\ge 0$ and $E \\ge 0$.',
    },
    {
      kind: 'para',
      text: 'What is feasible is a smaller collection. With money income $M$ per week, a price $p_F$ per unit of food and a price $p_E$ per unit of entertainment, the **budget set** is the set of bundles whose total cost does not exceed income:',
    },
    {
      kind: 'equation',
      latex: 'p_F \\cdot F \\ + \\ p_E \\cdot E \\ \\le \\ M',
      note: 'the budget constraint: weekly spending on food and entertainment cannot exceed weekly income.',
    },
    {
      kind: 'para',
      text: 'The consumer\'s task is now easy to state and hard to do: among the affordable bundles, choose one the consumer likes best. Written compactly, the problem is to find a bundle $x^*$ in the budget set such that $x^* \\succeq x$ for every other affordable $x$. The preference symbol $\\succeq$ carries the whole job, and giving it precise meaning is the business of this lesson.',
    },
    {
      kind: 'para',
      text: 'One feature deserves a pause. Preferences must be defined over the whole consumption set, not merely over today\'s affordable bundles. Income and prices move, and a theory that ranked only this week\'s purchases would say nothing about next week\'s. The axioms below therefore speak about every bundle, however exotic — 40 units of food and none of entertainment may never be affordable, but it is still a bundle the theory must be able to rank.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The consumer problem',
      text: 'Given prices $p_F$ and $p_E$, income $M$, and a preference relation $\\succeq$ over the consumption set, the **consumer problem** is to choose a bundle in the budget set that is at least as good as every other bundle in it. Solving it is the work of coming lessons; stating it precisely is the work of this one.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Bundle',
          def: 'A complete list of quantities of every good; in the two-good case a pair $(F, E)$ of food and entertainment per week.',
        },
        {
          term: 'Consumption set',
          def: 'The set of all conceivable bundles; here every pair with $F \\ge 0$ and $E \\ge 0$.',
        },
        {
          term: 'Budget set',
          def: 'The set of bundles whose total cost at given prices does not exceed money income.',
        },
        {
          term: 'Consumer problem',
          def: 'The task of choosing, from the budget set, a bundle at least as good as every other bundle in it.',
        },
      ],
    },
    {
      kind: 'heading',
      text: 'Ranking Bundles: The Preference Relation',
    },
    {
      kind: 'para',
      text: 'Economists refuse to open the consumer\'s head. Whether food satisfies hunger, health or habit, whether entertainment counts as culture or escape — the theory does not ask. It asks only that the consumer can rank bundles, and it records every ranking in a single relation, the primitive of the whole subject.',
    },
    {
      kind: 'para',
      text: 'The primitive is **weak preference**, read as "is at least as good as". The wording is deliberately cautious — weaker than "is better than", stronger than "is different from" — and its formal statement follows.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Weak preference',
      text: 'A bundle $A$ is said to be **at least as good as** a bundle $B$ if, offered the choice between the two, the consumer is not willing to rule $A$ out: either $A$ wins outright, or the two are equally acceptable. The relation, written $A \\succeq B$, is defined on every pair of bundles in the consumption set.',
    },
    {
      kind: 'para',
      text: 'Thus, $A \\succeq B$. Read aloud: "$A$ is at least as good as $B$." Two familiar relations are then manufactured from this one, not added to it.',
    },
    {
      kind: 'para',
      text: '**Strict preference**, $A \\succ B$, holds when $A$ is at least as good as $B$ and $B$ is not at least as good as $A$. **Indifference**, $A \\sim B$, holds when the relation runs both ways. The derivation makes both precise and draws one consequence.',
    },
    {
      kind: 'derivation',
      title: 'From Weak Preference to Its Two Offshoots',
      statement: 'Both stronger relations are defined from the single primitive $\\succeq$; nothing new is assumed.',
      steps: [
        {
          label: 'Strict preference',
          formula: 'A \\succ B \\iff A \\succeq B \\ \\text{ and not } \\ B \\succeq A',
          explanation: 'One direction of the weak relation holds and the other fails: $A$ clears the bar against $B$, and $B$ fails the same bar against $A$.',
        },
        {
          label: 'Indifference',
          formula: 'A \\sim B \\iff A \\succeq B \\ \\text{ and } \\ B \\succeq A',
          explanation: 'Each bundle clears the bar against the other, so neither is strictly preferred.',
        },
        {
          label: 'The three-way split',
          formula: 'A \\succ B \\quad \\text{or} \\quad A \\sim B \\quad \\text{or} \\quad B \\succ A',
          explanation: 'Once completeness is granted below, exactly one of the three verdicts holds for every pair of distinct bundles.',
        },
      ],
      result: 'Strict preference and indifference are readings of the one weak relation, not extra assumptions: every ranked pair receives exactly one verdict — $A \\succ B$, $A \\sim B$ or $B \\succ A$.',
    },
    {
      kind: 'formula',
      name: 'Strict preference from weak',
      latex: 'A \\succ B \\iff A \\succeq B \\text{ and not } B \\succeq A',
      note: 'converts any pair of reports about the weak relation into a strict verdict.',
    },
    {
      kind: 'formula',
      name: 'Indifference from weak',
      latex: 'A \\sim B \\iff A \\succeq B \\text{ and } B \\succeq A',
      note: 'indifference is a two-directional verdict, not a failure to answer.',
    },
    {
      kind: 'para',
      text: 'For example, take three reports a consumer might make about the pair $A$ and $B$, and classify each:',
    },
    {
      kind: 'list',
      items: [
        '(i) The consumer says $A \\succeq B$ and $B \\succeq A$: both directions hold, so the verdict is indifference, $A \\sim B$.',
        '(ii) The consumer says $A \\succeq B$ and refuses $B \\succeq A$: the reverse fails, so $A \\succ B$.',
        '(iii) The consumer can say neither: the pair goes unranked — not a third verdict, but a hole in the ranking, and exactly what the first axiom exists to forbid.',
      ],
      ordered: true,
      marker: 'roman',
    },
    {
      kind: 'para',
      text: 'A note on what preferences are not. The relation $\\succeq$ records the consumer\'s own ranking, whatever its source — habit, ethics, craving or fashion. It is silent on intensity: $A \\succ B$ says which bundle wins, never by how much. "How much" is the business of the utility function, and even there the honest answer will be narrower than the name suggests — the next lesson says exactly how.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Weak preference',
          def: 'The primitive relation $\\succeq$, read "is at least as good as"; every other preference concept is defined from it.',
        },
        {
          term: 'Strict preference',
          def: '$A \\succ B$: $A \\succeq B$ holds and $B \\succeq A$ fails; read "is strictly better than".',
        },
        {
          term: 'Indifference',
          def: '$A \\sim B$: both directions of the weak relation hold; the two bundles are equally acceptable.',
        },
      ],
    },
    {
      kind: 'heading',
      text: 'The Three Axioms, Read Carefully',
    },
    {
      kind: 'para',
      text: 'A preference relation could in principle be anything — gappy, circular, perverse. The theory admits only relations satisfying three restrictions, stated as **axioms**: assumptions shown at the door, not theorems proved inside. Each is read here in one discipline: the formal statement in words and symbols, a worked example, and an honest note on where real consumers wobble.',
    },
    {
      kind: 'para',
      text: '**Axiom 1 — Completeness.** For any two bundles $A$ and $B$ in the consumption set, the consumer can rank them: $A$ is at least as good as $B$, or $B$ is at least as good as $A$ — or both, when the consumer is indifferent.',
    },
    {
      kind: 'equation',
      latex: 'A \\succeq B \\quad \\text{or} \\quad B \\succeq A \\qquad \\text{for every pair of bundles } A, B',
      note: 'completeness: every pair receives a verdict; "both directions" is precisely the case of indifference.',
    },
    {
      kind: 'para',
      text: 'Read the demand precisely. The axiom does not say the ranking is quick, or painless, or made without sighing; it says an answer exists, so the consumer is never stuck without an ordering. Nor does it demand a strict verdict — "both" is a full answer, namely indifference. What completeness forbids is the shrug: "I cannot compare them" is not a permissible sentence in this theory.',
    },
    {
      kind: 'example',
      title: 'Two hard-to-compare bundles: what does completeness demand?',
      steps: [
        'Take the bundles X = (2, 5) — spare diet, rich entertainment — and Y = (5, 1), the reverse.',
        'Neither bundle contains at least as much of both goods, so nothing in this lesson settles the pair from the outside.',
        'Completeness steps in with a demand, not an answer: some verdict must exist — $X \\succ Y$, $Y \\succ X$ or $X \\sim Y$.',
        'Which verdict this consumer produces is extra information the axiom does not supply; it guarantees only that the question has an answer.',
      ],
      answer: 'Completeness guarantees a verdict exists for (2, 5) against (5, 1); it does not say which verdict.',
    },
    {
      kind: 'para',
      text: 'The honest note: real consumers hesitate. Faced with near-identical bundles people pause, and a pause is not an indifference — indifference is a verdict, hesitation a delay. Stated rankings can also shift with how a question is framed. Completeness models the consumer at the moment of choice, not mid-deliberation; Behavioural economics takes the wobble itself as its subject.',
    },
    {
      kind: 'para',
      text: '**Axiom 2 — Transitivity.** If $A$ is at least as good as $B$, and $B$ is at least as good as $C$, then $A$ is at least as good as $C$. The ranking never loops back on itself.',
    },
    {
      kind: 'equation',
      latex: 'A \\succeq B \\ \\text{ and } \\ B \\succeq C \\quad \\Rightarrow \\quad A \\succeq C',
      note: 'transitivity: past comparisons bind future ones.',
    },
    {
      kind: 'para',
      text: 'Worked example. A consumer reports $A \\succeq B$ and $B \\succeq C$, with $A = (4, 2)$, $B = (3, 3)$ and $C = (2, 5)$. Transitivity does not ask the consumer about $A$ and $C$ at all — it commits the consumer in advance: $A \\succeq C$. A later report of $C \\succ A$ would not be new information; it would contradict the first two and break the axiom.',
    },
    {
      kind: 'para',
      text: 'The defence of the axiom is the **money pump**. A consumer whose strict preferences run in a circle — $A \\succ B$, $B \\succ C$ and $C \\succ A$ — can be relieved of money while ending every round holding exactly the bundle they started with. The figure below draws the circle; the example that follows prices a lap in rupees.',
    },
    {
      kind: 'figure',
      caption: 'An intransitive cycle drawn as a loop: strict preference runs A ≻ B, B ≻ C and C ≻ A, so every bundle is beaten by another — there is no best bundle. Holding any bundle, the consumer will pay a fee to swap it for the one that beats it — A for C, C for B, B for A — and arrives back at the start, lighter by the fees: ₹45 a lap in the worked example.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 400" width="100%" role="img" aria-label="Intransitive preference cycle as a closed loop among bundles A, B and C, with no best bundle"><defs><marker id="cycArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/></marker></defs><text x="280" y="34" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">An intransitive cycle</text><g fill="none" stroke="#ea580c" stroke-width="2.5"><path d="M 259 124 Q 181 174 171 266" marker-end="url(#cycArrow)"/><path d="M 188 302 Q 280 362 372 302" marker-end="url(#cycArrow)"/><path d="M 389 266 Q 379 174 301 124" marker-end="url(#cycArrow)"/></g><circle cx="280" cy="90" r="34" fill="#ffedd5" stroke="#16a34a" stroke-width="2.5"/><circle cx="150" cy="300" r="34" fill="#ffedd5" stroke="#16a34a" stroke-width="2.5"/><circle cx="410" cy="300" r="34" fill="#ffedd5" stroke="#16a34a" stroke-width="2.5"/><text x="280" y="96" text-anchor="middle" font-size="18" font-weight="bold" fill="#166534">A</text><text x="150" y="306" text-anchor="middle" font-size="18" font-weight="bold" fill="#166534">B</text><text x="410" y="306" text-anchor="middle" font-size="18" font-weight="bold" fill="#166534">C</text><text x="120" y="190" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#166534">A ≻ B</text><text x="280" y="388" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#166534">B ≻ C</text><text x="438" y="190" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#166534">C ≻ A</text><text x="280" y="222" text-anchor="middle" font-size="14" font-weight="bold" fill="#dc2626">no best bundle</text><text x="280" y="244" text-anchor="middle" font-size="11" fill="#0f766e">each is beaten by another</text></svg>',
    },
    {
      kind: 'example',
      title: 'Price one full lap of the money pump',
      steps: [
        'Take the cycle: the consumer strictly prefers $C$ to $A$, $B$ to $C$, and $A$ to $B$, begins holding $A$, and the trader charges ₹15 per swap.',
        'First swap: hand over $A$ plus ₹15, receive $C$. Since $C \\succ A$, the consumer accepts — holding $C$, ₹15 poorer.',
        'Second swap: hand over $C$ plus ₹15, receive $B$. Since $B \\succ C$, accepted — holding $B$, ₹30 poorer in total.',
        'Third swap: hand over $B$ plus ₹15, receive $A$. Since $A \\succ B$, accepted — holding $A$ once more, ₹45 poorer in total.',
        'Check the round: the consumer began and ended holding $A$, so nothing was gained, and the trader can offer the same three swaps again.',
      ],
      answer: 'Every lap returns the consumer to A at a cost of 3 × ₹15 = ₹45, repeatable for as long as the trader is patient.',
    },
    {
      kind: 'para',
      text: 'The honest note: cycles do occur among real people. When each pairwise comparison is made against a different reference point, or choices are spread across time, stated preferences can loop. The money pump says such loops are expensive to hold, not that they never exist; Behavioural economics treats the loop itself as a finding to be explained.',
    },
    {
      kind: 'para',
      text: '**Axiom 3 — Monotonicity, or more-is-better.** If $A$ contains at least as much of every good as $B$, and strictly more of at least one good, then $A$ is strictly preferred to $B$. More of any good, other things equal, never hurts.',
    },
    {
      kind: 'equation',
      latex: 'A \\ge B \\ \\text{ component-wise, } A \\ne B \\quad \\Rightarrow \\quad A \\succ B',
      note: 'monotonicity: extra units of a good, with nothing else changed, are always welcome.',
    },
    {
      kind: 'para',
      text: 'Worked example. Compare $A = (4, 3)$ with $B = (3, 3)$: food rises, entertainment unchanged, and monotonicity settles the pair outright — $A \\succ B$. Compare $A = (4, 3)$ with $B = (4, 2)$: entertainment rises, food fixed, and again $A \\succ B$. Neither verdict asked the consumer. Foundation Economics put this in words — more is preferred to less; this book now has it in symbols strong enough to build on.',
    },
    {
      kind: 'para',
      text: 'The honest note: satiation is real. A consumer sated on food ranks a seventeenth helping below the sixteenth, and some things that could sit on an axis are bads — more of them preferred to less never at all. The standard reply: define the goods of the model as goods over the budget range where scarcity binds. Monotonicity claims the model\'s territory, and Behavioural economics catalogues the exceptions.',
    },
    {
      kind: 'para',
      text: 'The figure below gathers the work onto one grid in the food–entertainment plane. Pairs 1 and 2 are settled by monotonicity alone — the winning bundle holds at least as much of both goods and strictly more of one. Pair 3 trades one good against the other, so monotonicity is silent, and completeness supplies the missing guarantee: an answer exists, and this consumer\'s answer is indifference.',
    },
    {
      kind: 'figure',
      caption: 'A grid of bundles in food–entertainment space. C (5, 5) beats A (2, 4), and A beats D (1, 1), by monotonicity alone — each winner holds at least as much of both goods and strictly more of one. The pair A (2, 4) against B (4, 2) cannot be settled that way: each bundle holds more of one good and less of the other. Completeness still guarantees an answer; for this consumer it is indifference, A ∼ B.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 440" width="100%" role="img" aria-label="Bundle comparison grid in food and entertainment space with three labelled pairs and a side panel of verdicts"><g stroke="#5eead4" stroke-width="1.2"><line x1="160" y1="74" x2="160" y2="350"/><line x1="240" y1="74" x2="240" y2="350"/><line x1="320" y1="74" x2="320" y2="350"/><line x1="400" y1="74" x2="400" y2="350"/><line x1="480" y1="74" x2="480" y2="350"/><line x1="560" y1="74" x2="560" y2="350"/><line x1="80" y1="304" x2="560" y2="304"/><line x1="80" y1="258" x2="560" y2="258"/><line x1="80" y1="212" x2="560" y2="212"/><line x1="80" y1="166" x2="560" y2="166"/><line x1="80" y1="120" x2="560" y2="120"/><line x1="80" y1="74" x2="560" y2="74"/></g><g stroke="#166534" stroke-width="2"><line x1="80" y1="350" x2="562" y2="350"/><line x1="80" y1="350" x2="80" y2="68"/></g><polygon points="80,58 74,70 86,70" fill="#166534"/><polygon points="572,350 560,344 560,356" fill="#166534"/><g font-size="11" fill="#166534" text-anchor="middle"><text x="80" y="370">0</text><text x="160" y="370">1</text><text x="240" y="370">2</text><text x="320" y="370">3</text><text x="400" y="370">4</text><text x="480" y="370">5</text><text x="560" y="370">6</text></g><g font-size="11" fill="#166534" text-anchor="end"><text x="66" y="354">0</text><text x="66" y="308">1</text><text x="66" y="262">2</text><text x="66" y="216">3</text><text x="66" y="170">4</text><text x="66" y="124">5</text><text x="66" y="78">6</text></g><g stroke="#d97706" stroke-width="2" stroke-dasharray="7 5"><line x1="480" y1="120" x2="240" y2="166"/><line x1="240" y1="166" x2="160" y2="304"/><line x1="240" y1="166" x2="400" y2="258"/></g><text x="352" y="132" text-anchor="middle" font-size="11" fill="#d97706">pair 1</text><text x="176" y="262" text-anchor="middle" font-size="11" fill="#d97706">pair 2</text><text x="312" y="196" text-anchor="middle" font-size="11" fill="#d97706">pair 3</text><circle cx="240" cy="166" r="6.5" fill="#16a34a"/><circle cx="400" cy="258" r="6.5" fill="#0f766e"/><circle cx="480" cy="120" r="6.5" fill="#dc2626"/><circle cx="160" cy="304" r="6.5" fill="#d97706"/><text x="254" y="144" font-size="12" font-weight="bold" fill="#166534">A (2, 4)</text><text x="414" y="278" font-size="12" font-weight="bold" fill="#166534">B (4, 2)</text><text x="494" y="112" font-size="12" font-weight="bold" fill="#166534">C (5, 5)</text><text x="174" y="300" font-size="12" font-weight="bold" fill="#166534">D (1, 1)</text><rect x="590" y="74" width="180" height="276" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/><text x="680" y="98" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#166534">Three pair comparisons</text><text x="602" y="124" font-size="11" fill="#166534">Pair 1: C (5,5) ≻ A (2,4)</text><text x="602" y="142" font-size="11" fill="#0f766e">more of both goods</text><text x="602" y="168" font-size="11" fill="#166534">Pair 2: A (2,4) ≻ D (1,1)</text><text x="602" y="186" font-size="11" fill="#0f766e">more of both goods</text><text x="602" y="212" font-size="11" fill="#166534">Pair 3: A (2,4) ∼ B (4,2)</text><text x="602" y="230" font-size="11" fill="#0f766e">each has more of one good</text><text x="602" y="258" font-size="11" fill="#0d9488">Pairs 1–2: monotonicity</text><text x="602" y="276" font-size="11" fill="#0d9488">settles them alone.</text><text x="602" y="304" font-size="11" fill="#0d9488">Pair 3: completeness</text><text x="602" y="322" font-size="11" fill="#0d9488">promises an answer.</text><text x="320" y="404" text-anchor="middle" font-size="12.5" fill="#166534">Food F (units per week)</text><text x="34" y="210" transform="rotate(-90 34 210)" text-anchor="middle" font-size="12.5" fill="#166534">Entertainment E (units per week)</text></svg>',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Completeness',
          def: 'Every pair of bundles can be ranked: for all $A$ and $B$, $A \\succeq B$ or $B \\succeq A$ (or both).',
        },
        {
          term: 'Transitivity',
          def: 'The ranking cannot loop: $A \\succeq B$ and $B \\succeq C$ imply $A \\succeq C$.',
        },
        {
          term: 'Monotonicity',
          def: 'More never hurts: a bundle with at least as much of every good and strictly more of one is strictly preferred.',
        },
        {
          term: 'Money pump',
          def: 'The argument that a cycle of strict preferences lets a trader extract fees from swaps that return the consumer to the start.',
        },
      ],
    },
    {
      kind: 'heading',
      text: 'What the Axioms Buy',
    },
    {
      kind: 'para',
      text: 'Why assume any of this? Not because the axioms are self-evident psychology — the honest notes have said as much. The reason is mathematical: together, the three axioms turn the consumer\'s choice into a **well-defined maximisation problem**. Strip any one of them and the problem comes apart in its own characteristic way.',
    },
    {
      kind: 'para',
      text: 'Completeness guarantees that any two affordable bundles can be compared, so "the best affordable bundle" means something — no candidate can hide from the contest. Transitivity guarantees the contest has a winner: on any finite menu a complete and transitive ranking has a top bundle, and on the full budget set a little regularity adds the same promise. Monotonicity makes the contest reach the edge of the budget: with divisible goods and positive prices, a consumer who can still afford strictly more of some good will not stop short — the whole income is spent, and the budget constraint binds, the fact on which the budget line and demand analysis of later lessons are built.',
    },
    {
      kind: 'derivation',
      title: 'A Preference Cycle Has No Best Bundle',
      statement: 'Under the cycle $A \\succ B \\succ C \\succ A$, the maximisation problem over the three bundles has no solution.',
      steps: [
        {
          label: 'Name the candidates',
          formula: 'x \\in \\{A, B, C\\}',
          explanation: 'A best bundle, if one exists, must be one of the three candidates — so test each in turn.',
        },
        {
          label: 'Read the cycle',
          formula: 'C \\succ A, \\quad B \\succ C, \\quad A \\succ B',
          explanation: 'Whichever bundle is proposed, the cycle names a rival that strictly beats it: A loses to C, B loses to A, C loses to B.',
        },
        {
          label: 'No survivor',
          formula: '\\text{every } x \\text{ is beaten by some } y',
          explanation: 'Every candidate is strictly beaten, so no bundle is at least as good as every other — the definition of a best bundle fails.',
        },
      ],
      result: 'One circular transitivity violation destroys the consumer problem itself: nothing is best, there is nothing to predict, and the money pump can begin its rounds.',
    },
    {
      kind: 'formula',
      name: 'The consumer problem, in symbols',
      latex: 'x^* \\succeq x \\ \\text{ for every } x \\text{ with } p_F F + p_E E \\le M',
      note: 'the target the axioms make meaningful: a best bundle exists to be sought inside the budget set.',
    },
    {
      kind: 'table',
      caption: 'The three axioms at a glance: what each says, and what each buys the theory.',
      head: ['Axiom', 'What it says', 'What it buys'],
      rows: [
        ['Completeness', 'Every pair of bundles can be ranked', 'No affordable bundle escapes comparison'],
        ['Transitivity', 'The ranking never loops back on itself', 'A best affordable bundle exists'],
        ['Monotonicity', 'More of any good, other things equal, never hurts', 'All income is spent; the budget binds'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'What the axioms are for',
      text: 'The axioms are not claims that people are calculating machines. They are the minimum structure that makes "choose the best affordable bundle" a well-posed question — one that later lessons can answer with prices and incomes. Each carries a defence too: forced choice for completeness, the money pump for transitivity, scarcity for monotonicity.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Indifference is not indecision',
      text: 'A report of $A \\sim B$ is a full answer — both directions of the weak relation hold. A consumer who cannot rank $A$ and $B$ at all has not reported indifference; they have violated completeness, and until the gap is closed the theory has no prediction. Exam-style questions test exactly this distinction.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-style traps on the axioms',
      text: 'Three classics: (1) treating indifference as a completeness failure — it is not, both directions hold; (2) quoting transitivity only for strict preference — it is stated on the weak relation; (3) reading monotonicity as a claim about utility numbers — it is a claim about bundles, and utility numbers arrive only in the next lesson.',
    },
    {
      kind: 'para',
      text: 'With the axioms in place, preferences can be given a working tool: the utility function. The next lesson defines it, and immediately polices its use — its numbers are a filing system for the ranking built here, not a measurement of anything.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Which statement is the axiom of completeness?',
          options: [
            'If $A \\succeq B$ and $B \\succeq C$, then $A \\succeq C$',
            'For any two bundles, $A \\succeq B$ or $B \\succeq A$ (or both)',
            'If $A$ has at least as much of every good as $B$, and more of one, then $A \\succ B$',
            'Every preference relation can be represented by a utility function',
          ],
          answer: 1,
          explain: 'Completeness guarantees every pair can be ranked — the second option. The first is transitivity, the third is monotonicity, and the fourth is a representation claim that belongs to the next lesson, not an axiom here.',
        },
        {
          q: 'A consumer reports $A \\sim B$ and $B \\sim C$. If preferences are transitive, what follows?',
          options: ['$A \\succ C$', '$A \\sim C$', 'Nothing: indifference is exempt from transitivity', 'Completeness fails'],
          answer: 1,
          explain: 'Indifference means both directions hold: $A \\succeq B$ with $B \\succeq C$ gives $A \\succeq C$; and $C \\succeq B$ with $B \\succeq A$ gives $C \\succeq A$. Both directions now hold for $A$ and $C$, so $A \\sim C$. Strict preference either way would contradict the reports, and nothing here fails completeness.',
        },
        {
          q: 'Monotonicity alone settles which of these pairwise comparisons (food, entertainment)?',
          options: ['(3, 3) against (3, 2)', '(3, 3) against (2, 4)', '(2, 2) against (3, 1)', 'None of them'],
          answer: 0,
          explain: 'Only (3, 3) against (3, 2) has one bundle holding at least as much of both goods and strictly more of one — settled: (3, 3) ≻ (3, 2). Each other pair trades one good for the other, so the consumer\'s own ranking is needed; the last option is therefore wrong.',
        },
        {
          q: 'A consumer with $A \\succ B$, $B \\succ C$ and $C \\succ A$ starts holding A. A trader offers three swaps, each for a small fee. Why are all three accepted?',
          options: [
            'Each swap hands the consumer a strictly preferred bundle, so each fee is worth paying',
            'The consumer misjudges and will refuse the second swap',
            'A strict cycle makes the consumer indifferent to swaps',
            'The fees are refunded when the loop closes',
          ],
          answer: 0,
          explain: 'Each swap exchanges the held bundle for one strictly preferred, so every fee is worth paying — that is the money pump, repeatable at will. Refusal would contradict the stated preferences, a strict cycle is not indifference, and no trader refunds the fees.',
        },
        {
          q: 'What do the three axioms jointly buy the theory?',
          options: [
            'A proof that consumers are rational in the everyday sense',
            'Utility numbers comparable across consumers',
            'A well-defined maximisation problem: a best affordable bundle exists to be sought',
            'A guarantee that demand curves slope downward',
          ],
          answer: 2,
          explain: 'They make "choose the best affordable bundle" well-posed: comparisons exist, a winner exists, the budget binds. Everyday rationality overstates them; comparable utility numbers are what the ordinal view forbids; and downward-sloping demand needs prices and the budget line, from later lessons.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises',
      sets: [
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style assertion–reason. Assertion (A): a consumer indifferent between two bundles has failed completeness. Reason (R): completeness demands a strict verdict for every pair. Evaluate A and R.',
              solution: [
                'Take the assertion first: indifference means both $A \\succeq B$ and $B \\succeq A$ hold — a complete ranking of the pair, not a failure.',
                'So the assertion is false.',
                'Now, the reason: completeness demands only a weak verdict — at least one direction of $\\succeq$ — and is satisfied when one or both hold.',
                'So the reason is false too, and it is the trap: the axiom never asks for strict preference.',
                'Hence both A and R are false.',
              ],
              answer: 'Both A and R are false; indifference fully satisfies completeness.',
            },
            {
              q: 'A consumer\'s strict preferences cycle: $A \\succ B$, $B \\succ C$ and $C \\succ A$. A trader offers the three swaps around the loop at ₹20 per swap and repeats the full lap three times. How much is extracted in total?',
              solution: [
                'Count the swaps in one lap: A for C, C for B, B back to A — three swaps.',
                'Cost one lap: $3 \\times 20 = 60$, so ₹60.',
                'Check the motive: each swap yields a strictly preferred bundle, so every fee is accepted.',
                'Now, three laps: $3 \\times 60 = 180$.',
              ],
              answer: '₹180 extracted over three laps; the consumer ends holding A once again.',
            },
            {
              q: 'Four bundles are proposed: W (4, 4), X (5, 2), Y (3, 5) and Z (4, 1) — first entry food, second entertainment. Using monotonicity alone, determine which of the six pairwise comparisons can be settled, with the verdict.',
              solution: [
                'List the six pairs: W–X, W–Y, W–Z, X–Y, X–Z, Y–Z.',
                'Take W (4, 4) against X (5, 2): less food, more entertainment — silent.',
                'Take W against Y (3, 5): more food, less entertainment — silent.',
                'Take W against Z (4, 1): same food, strictly more entertainment — settled: W ≻ Z.',
                'Take X (5, 2) against Y (3, 5): more food, less entertainment — silent.',
                'Take X against Z (4, 1): strictly more of both goods — settled: X ≻ Z.',
                'Take Y (3, 5) against Z (4, 1): less food, more entertainment — silent.',
                'Hence exactly two of the six pairs are settled, as the grid below confirms.',
              ],
              answer: 'Monotonicity settles only W ≻ Z and X ≻ Z; the other four pairs trade one good against the other.',
              figures: [
                {
                  caption: 'The four exercise bundles on the food–entertainment grid. Only the two dashed arrows can be read off monotonicity alone: W ≻ Z and X ≻ Z. Every other pair trades food against entertainment, so the consumer\'s own ranking is needed.',
                  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 380" width="100%" role="img" aria-label="Exercise grid with bundles W, X, Y and Z, and arrows showing W preferred to Z and X preferred to Z"><defs><marker id="exArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/></marker></defs><g stroke="#5eead4" stroke-width="1.2"><line x1="100" y1="84" x2="100" y2="300"/><line x1="140" y1="84" x2="140" y2="300"/><line x1="180" y1="84" x2="180" y2="300"/><line x1="220" y1="84" x2="220" y2="300"/><line x1="260" y1="84" x2="260" y2="300"/><line x1="300" y1="84" x2="300" y2="300"/><line x1="60" y1="264" x2="300" y2="264"/><line x1="60" y1="228" x2="300" y2="228"/><line x1="60" y1="192" x2="300" y2="192"/><line x1="60" y1="156" x2="300" y2="156"/><line x1="60" y1="120" x2="300" y2="120"/><line x1="60" y1="84" x2="300" y2="84"/></g><g stroke="#166534" stroke-width="2"><line x1="60" y1="300" x2="306" y2="300"/><line x1="60" y1="300" x2="60" y2="78"/></g><polygon points="60,70 54,82 66,82" fill="#166534"/><polygon points="314,300 302,294 302,306" fill="#166534"/><g font-size="11" fill="#166534" text-anchor="middle"><text x="60" y="318">0</text><text x="140" y="318">2</text><text x="220" y="318">4</text><text x="300" y="318">6</text></g><g font-size="11" fill="#166534" text-anchor="end"><text x="46" y="304">0</text><text x="46" y="232">2</text><text x="46" y="160">4</text><text x="46" y="88">6</text></g><line x1="232" y1="164" x2="232" y2="256" stroke="#ea580c" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#exArrow)"/><line x1="255" y1="233" x2="228" y2="256" stroke="#ea580c" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#exArrow)"/><circle cx="220" cy="156" r="5.5" fill="#16a34a"/><circle cx="260" cy="228" r="5.5" fill="#0f766e"/><circle cx="180" cy="120" r="5.5" fill="#dc2626"/><circle cx="220" cy="264" r="5.5" fill="#d97706"/><text x="220" y="140" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">W (4,4)</text><text x="272" y="222" font-size="11" font-weight="bold" fill="#166534">X (5,2)</text><text x="180" y="104" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">Y (3,5)</text><text x="220" y="286" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">Z (4,1)</text><text x="240" y="206" font-size="11" font-weight="bold" fill="#ea580c">W ≻ Z</text><text x="258" y="282" font-size="11" font-weight="bold" fill="#ea580c">X ≻ Z</text><text x="180" y="344" text-anchor="middle" font-size="11.5" fill="#166534">Food F (units per week)</text><text x="28" y="190" transform="rotate(-90 28 190)" text-anchor="middle" font-size="11.5" fill="#166534">Entertainment E (units per week)</text></svg>',
                },
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Assume the weak relation $\\succeq$ is complete and transitive. Show that the strict preference it defines is also transitive: if $A \\succ B$ and $B \\succ C$, then $A \\succ C$.',
              solution: [
                'Split the target: $A \\succ C$ needs $A \\succeq C$ to hold and $C \\succeq A$ to fail.',
                'Take the first half: $A \\succ B$ gives $A \\succeq B$, and $B \\succ C$ gives $B \\succeq C$.',
                'Chain them: transitivity delivers $A \\succeq C$.',
                'Now, the second half by contradiction: suppose $C \\succeq A$ held.',
                'Chain again: $C \\succeq A$ with $A \\succeq B$ would give $C \\succeq B$.',
                'But $B \\succ C$ means $C \\succeq B$ fails — a contradiction.',
                'So $C \\succeq A$ cannot hold, and both halves are in hand.',
                'Hence $A \\succ C$: strict preference inherits transitivity from the weak relation.',
              ],
              answer: 'Strict preference is transitive whenever the underlying weak relation is complete and transitive.',
            },
            {
              q: 'A consumer with monotone preferences faces $p_F = ₹10$, $p_E = ₹5$ and income $M = ₹100$, with both goods divisible. Show that a bundle leaving income unspent cannot be the chosen bundle.',
              solution: [
                'Take any affordable bundle $(F, E)$ with slack: $10F + 5E < 100$, and write $s = 100 - (10F + 5E) > 0$.',
                'Buy more food: let $\\delta = s/20$ extra units, costing $10\\delta = s/2$ — half the slack.',
                'Check the new bundle $(F + \\delta, E)$: spending is $10F + 5E + s/2 < 100$, so it is affordable.',
                'Now, compare: it has strictly more food and the same entertainment, so monotonicity ranks it strictly better.',
                'So any bundle with slack is strictly beaten by an affordable bundle, and cannot be chosen.',
                'Hence the choice, if it exists, spends the whole income: $10F + 5E = 100$.',
              ],
              answer: 'A bundle with unspent income is strictly dominated by an affordable bundle with more food; the choice must satisfy 10F + 5E = 100.',
            },
            {
              q: 'Two reports arrive. (i) A consumer states $A \\succeq B$, $B \\succeq C$ and also $C \\succ A$. (ii) A consumer states that bundles X and Y are so different that no ranking is possible. For each, name the axiom violated and the consequence for the consumer problem.',
              solution: [
                'Take report (i): from $A \\succeq B$ and $B \\succeq C$, transitivity forces $A \\succeq C$.',
                'But $C \\succ A$ requires $A \\succeq C$ to fail — a direct contradiction.',
                'The consequence: the money pump — each swap around the cycle is accepted for a fee, and no best bundle exists.',
                'Now, report (ii): an unranked pair violates completeness, which demands a direction for every pair.',
                'The consequence: a gap — if the choice narrows to X against Y, the theory cannot predict it.',
                'Hence the failures differ in kind: transitivity failure breeds cycles, completeness failure breeds gaps.',
              ],
              answer: 'Report (i) violates transitivity (a cycle, open to the money pump); report (ii) violates completeness (a gap, no prediction).',
            },
          ],
        },
      ],
    },
  ],
}

const lesson2: Lesson = {
  id: 'micro-utilitys-ordinal-honesty',
  number: '1.2',
  title: 'Utility’s Ordinal Honesty',
  concepts: [
    'utility function as an order-preserving numbering',
    'cardinal versus ordinal utility',
    'the marginal revolution of the 1870s',
    'strictly increasing transformations',
    'marginal utility from a table',
    'diminishing marginal utility',
    'why interpersonal comparisons are not made',
  ],
  objectives: [
    'Define a utility function as a numbering of bundles that respects the preference ordering, and test whether a given numbering qualifies',
    'Explain why a strictly increasing transformation of a utility function describes the same preferences, and verify the invariance on a concrete bundle table',
    'Compute marginal utility from a utility table and read diminishing marginal utility from the numbers',
    'State what utility numbers may and may not be used for under the ordinal view, including comparisons across people',
  ],
  prerequisites: ['micro-the-axioms-read'],
  blocks: [
    {
      kind: 'para',
      text: "Lesson 1.1 built preferences from three axioms — completeness, transitivity and more-is-better — and never once attached a number to a bundle. This lesson does exactly that, and immediately draws the line between what such numbers honestly mean and what they merely appear to mean.",
    },
    {
      kind: 'para',
      text: "A utility function, we will insist, is a numbering: a set of labels pinned on bundles in a way that respects the ranking, and nothing more. Get that straight early, and half the confusion that afflicts intermediate microeconomics never happens at all.",
    },
    { kind: 'heading', text: 'A Numbering That Respects The Order' },
    {
      kind: 'para',
      text: 'A utility function U takes each bundle and prints a number on it: U(A) for bundle A, U(B) for bundle B. The printing obeys one rule only. Whenever the consumer strictly prefers A to B, the number on A must be the larger; whenever the consumer is indifferent, the numbers must be equal. That is the entire contract: the number measures nothing — it is a rank in disguise, like a seat number that says where you sit, not how much you enjoy the show.',
    },
    {
      kind: 'para',
      text: 'It is worth pausing on how little work these numbers do. If bundle A carries 16 and bundle B carries 12, the honest reading is one bit of news — A is preferred to B — and one non-fact: 16 is not sixteen units of anything, and the gap of 4 is not four units of extra satisfaction. Whether such gaps can ever mean something is the cardinal question, taken up next.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Utility Function',
      text: "A *utility function* is said to represent the preference relation ≽ if it assigns a number U(A) to every bundle A so that $U(A) > U(B)$ exactly when $A \\succ B$, and $U(A) = U(B)$ exactly when $A \\sim B$. Thus, $A \\succ B \\iff U(A) > U(B)$: the labels carry the ranking and nothing else.",
    },
    {
      kind: 'terms',
      items: [
        { term: 'Utility function', def: 'A numbering of bundles that respects the preference ordering: U(A) > U(B) exactly when A is preferred to B, with equal labels exactly at indifference.' },
        { term: 'Representation of preferences', def: 'Any utility function whose ordering of the bundles mirrors the preference relation; one of infinitely many equally valid numberings.' },
        { term: 'Util', def: 'The invented unit of the cardinal tradition, on which utility differences were read as measurable quantities of satisfaction.' },
      ],
    },
    {
      kind: 'para',
      text: 'For example, let the two goods of this chapter be food F and entertainment E, both measured in units per week, and suppose the preference ordering is represented by the simple numbering $U = F \\cdot E$. Then four bundles can be ranked by multiplication alone:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'compare D = (4, 4) with B = (3, 5): $U(D) = 16$ against $U(B) = 15$, so D ≻ B — a close call, but a strict one;',
        'compare A = (2, 6) with C = (5, 2): $U(A) = 12$ against $U(C) = 10$, so A ≻ C — the consumer accepts less food in exchange for much more entertainment;',
        'string the comparisons together: the induced ranking is D ≻ B ≻ A ≻ C, and every question of the form which-of-these-two-wins is answered by comparing two products.',
      ],
    },
    {
      kind: 'para',
      text: 'Notice what the function did not do. It did not say D yields sixteen units of pleasure; it said only that D outranks B, B outranks A and A outranks C. A different, equally legal numbering could print 1600, 1500, 1200 and 1000 on the same four bundles and describe the consumer identically. Hold that thought: it becomes the formal centre of the section on transformations.',
    },
    { kind: 'heading', text: 'Cardinal Hopes, Ordinal Reality' },
    {
      kind: 'para',
      text: 'The distinction we are about to name has a history. In the early 1870s three economists, working independently, rebuilt the theory of value on utility at the margin: William Stanley Jevons in England, Carl Menger in Austria and Léon Walras in Lausanne. Jevons published his Theory of Political Economy in 1871, Menger his Grundsätze in the same year, and Walras the first part of his Éléments in 1874. The episode is the marginal revolution, and its arithmetic — reasoning at the margin — runs through every chapter of this book.',
    },
    {
      kind: 'para',
      text: 'The revolutionaries wrote as though utility were measurable. Jevons reached for the calculus of quantities — increments, differentials, ratios — a language that presumes a scale, and the tradition spoke of utility in a unit textbooks later named the util: a bundle could be worth 16 utils to one consumer and 10 to another. Call this the cardinal view: not merely which bundle wins, but by how many utils, is treated as a fact — and one person’s utils could be set against another’s.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The Marginal Revolution',
      text: 'Jevons (1871), Menger (1871) and Walras (1874) placed marginal utility at the centre of value theory, each working without knowledge of the others and each treating utility differences as measurable. The cardinal reading dominated for decades, but it did not survive: the ordinal view keeps the marginal arithmetic and quietly discards the measuring rod.',
    },
    {
      kind: 'para',
      text: 'Modern consumer theory is more austere. It asks utility numbers to carry the order and nothing else. On this ordinal view the utility function is a labelling device, like finishing positions in a race: first, second and third tell you who beat whom, but the gaps claim nothing about by how much. Vilfredo Pareto saw in the early twentieth century that the theory could run on orderings alone, and Hicks and Allen made the ordinal approach standard in 1934. We adopt it for the rest of the book.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why Austerity Wins',
      text: 'Dropping the measurability assumption costs the theory nothing it needs: every object used in this book — indifference curves, the marginal rate of substitution, demand — is built from the order alone. The ordinal view does more with less, which is why it displaced the cardinal programme rather than merely retreating from it.',
    },
    {
      kind: 'para',
      text: "The austerity has a sharp edge: under the ordinal view, comparing utility numbers across people is meaningless. Suppose a survey prints Ana's favourite bundle at 60 and Ben's at 55. The numbers come from two different labellings, with no common unit, no common zero and no connecting rule; Ana-is-five-happier-than-Ben is not a cautious approximation — it is a sentence this theory cannot even formulate. Statements ranking one person's own bundles are fine; statements setting her numbers against his are not made.",
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Never Compare Across People',
      text: "One consumer's utility numbers may be compared with each other: bigger label, better bundle. One consumer's numbers may not be compared with another's: the numberings are private and arbitrary. Any argument that adds one person's utils to another's has imported an assumption from outside this theory — later courses state such assumptions openly.",
    },
    {
      kind: 'terms',
      items: [
        { term: 'Ordinal utility', def: 'The view that utility numbers carry order only: a bigger label means a better bundle, and the sizes of differences carry no meaning.' },
        { term: 'Cardinal utility', def: 'The view that utility is measurable, so that differences between utility numbers are meaningful facts, as the 1870s marginalists assumed.' },
        { term: 'Marginal revolution', def: 'The recasting of value theory around marginal utility by Jevons, Menger and Walras in the early 1870s.' },
      ],
    },
    { kind: 'heading', text: 'Transformations That Change Nothing' },
    {
      kind: 'para',
      text: 'Here is the technical heart of the lesson, and it is short. If U is a valid numbering of the bundles, then any strictly increasing transformation of U is an equally valid numbering of the same preferences. Squaring every label is legal when the labels are positive; multiplying by 3 and adding 5 is legal; so are doubling, taking roots and any other rule that never turns a larger input into a smaller output. The preferences do not change, because the only information the numbering carries — the order — does not change.',
    },
    {
      kind: 'para',
      text: 'Work it concretely on the four bundles of the running example. One analyst numbers with $U = F \\cdot E$; a second squares the labels, $V = (F \\cdot E)^{2}$; a third stretches them, $W = 3U + 5$. The table below shows all three numberings side by side, sorted best-first. Read down the columns: the numbers are wildly different — 16 against 256 against 53 — yet the ranking row by row is identical. D sits at the top under every numbering, C at the bottom, and no pair of bundles ever swaps places.',
    },
    {
      kind: 'table',
      caption: 'One preference ordering, three equally valid numberings',
      head: ['Rank', 'Bundle', '(F, E)', 'U = F·E', 'V = (F·E)²', 'W = 3U + 5'],
      rows: [
        ['1', 'D', '(4, 4)', '16', '256', '53'],
        ['2', 'B', '(3, 5)', '15', '225', '50'],
        ['3', 'A', '(2, 6)', '12', '144', '41'],
        ['4', 'C', '(5, 2)', '10', '100', '35'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The same four bundles ranked under U = F·E (left) and V = (F·E)² (right). The connecting arrows run straight across without crossing, because squaring positive labels never reorders them: the printed numbers differ — 16 becomes 256, 10 becomes 100 — but the ranking D ≻ B ≻ A ≻ C is identical under both numberings, which is all the theory ever asks of the numbers.',
      svg: '<svg viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side-by-side tables rank four bundles under U equals F times E and under V equals U squared; arrows connect identical ranks and never cross" style="width:100%;height:auto;font-family:system-ui,sans-serif"><rect x="298" y="8" width="84" height="34" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/><text x="340" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#ea580c">V = U²</text><rect x="48" y="64" width="250" height="28" fill="#16a34a"/><text x="64" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">Rank</text><text x="80" y="82" font-size="11.5" font-weight="700" fill="#ffffff">Bundle</text><text x="146" y="82" font-size="11.5" font-weight="700" fill="#ffffff">(F, E)</text><text x="252" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">U = F·E</text><rect x="48" y="92" width="250" height="40" fill="#ffffff"/><rect x="48" y="132" width="250" height="40" fill="#fef3c7"/><rect x="48" y="172" width="250" height="40" fill="#ffffff"/><rect x="48" y="212" width="250" height="40" fill="#fef3c7"/><line x1="48" y1="132" x2="298" y2="132" stroke="#5eead4" stroke-width="1.2"/><line x1="48" y1="172" x2="298" y2="172" stroke="#5eead4" stroke-width="1.2"/><line x1="48" y1="212" x2="298" y2="212" stroke="#5eead4" stroke-width="1.2"/><circle cx="64" cy="112" r="10" fill="#166534"/><text x="64" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1</text><text x="80" y="117" font-size="13.5" font-weight="700" fill="#166534">D</text><text x="146" y="117" font-size="12.5" fill="#166534">(4, 4)</text><text x="252" y="117" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">16</text><circle cx="64" cy="152" r="10" fill="#166534"/><text x="64" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">2</text><text x="80" y="157" font-size="13.5" font-weight="700" fill="#166534">B</text><text x="146" y="157" font-size="12.5" fill="#166534">(3, 5)</text><text x="252" y="157" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">15</text><circle cx="64" cy="192" r="10" fill="#166534"/><text x="64" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">3</text><text x="80" y="197" font-size="13.5" font-weight="700" fill="#166534">A</text><text x="146" y="197" font-size="12.5" fill="#166534">(2, 6)</text><text x="252" y="197" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">12</text><circle cx="64" cy="232" r="10" fill="#166534"/><text x="64" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">4</text><text x="80" y="237" font-size="13.5" font-weight="700" fill="#166534">C</text><text x="146" y="237" font-size="12.5" fill="#166534">(5, 2)</text><text x="252" y="237" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">10</text><rect x="382" y="64" width="250" height="28" fill="#16a34a"/><text x="398" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">Rank</text><text x="414" y="82" font-size="11.5" font-weight="700" fill="#ffffff">Bundle</text><text x="480" y="82" font-size="11.5" font-weight="700" fill="#ffffff">(F, E)</text><text x="568" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">V = (F·E)²</text><rect x="382" y="92" width="250" height="40" fill="#ffffff"/><rect x="382" y="132" width="250" height="40" fill="#fef3c7"/><rect x="382" y="172" width="250" height="40" fill="#ffffff"/><rect x="382" y="212" width="250" height="40" fill="#fef3c7"/><line x1="382" y1="132" x2="632" y2="132" stroke="#5eead4" stroke-width="1.2"/><line x1="382" y1="172" x2="632" y2="172" stroke="#5eead4" stroke-width="1.2"/><line x1="382" y1="212" x2="632" y2="212" stroke="#5eead4" stroke-width="1.2"/><circle cx="398" cy="112" r="10" fill="#166534"/><text x="398" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1</text><text x="414" y="117" font-size="13.5" font-weight="700" fill="#166534">D</text><text x="480" y="117" font-size="12.5" fill="#166534">(4, 4)</text><text x="568" y="117" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">256</text><circle cx="398" cy="152" r="10" fill="#166534"/><text x="398" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">2</text><text x="414" y="157" font-size="13.5" font-weight="700" fill="#166534">B</text><text x="480" y="157" font-size="12.5" fill="#166534">(3, 5)</text><text x="568" y="157" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">225</text><circle cx="398" cy="192" r="10" fill="#166534"/><text x="398" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">3</text><text x="414" y="197" font-size="13.5" font-weight="700" fill="#166534">A</text><text x="480" y="197" font-size="12.5" fill="#166534">(2, 6)</text><text x="568" y="197" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">144</text><circle cx="398" cy="232" r="10" fill="#166534"/><text x="398" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">4</text><text x="414" y="237" font-size="13.5" font-weight="700" fill="#166534">C</text><text x="480" y="237" font-size="12.5" fill="#166534">(5, 2)</text><text x="568" y="237" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">100</text><line x1="304" y1="112" x2="372" y2="112" stroke="#d97706" stroke-width="2.2"/><path d="M380,112 L368,107 L368,117 Z" fill="#d97706"/><line x1="304" y1="152" x2="372" y2="152" stroke="#d97706" stroke-width="2.2"/><path d="M380,152 L368,147 L368,157 Z" fill="#d97706"/><line x1="304" y1="192" x2="372" y2="192" stroke="#d97706" stroke-width="2.2"/><path d="M380,192 L368,187 L368,197 Z" fill="#d97706"/><line x1="304" y1="232" x2="372" y2="232" stroke="#d97706" stroke-width="2.2"/><path d="M380,232 L368,227 L368,237 Z" fill="#d97706"/><rect x="48" y="64" width="250" height="188" fill="none" stroke="#16a34a" stroke-width="1.4"/><rect x="382" y="64" width="250" height="188" fill="none" stroke="#16a34a" stroke-width="1.4"/><text x="340" y="316" text-anchor="middle" font-size="12.5" fill="#0f766e">D ≻ B ≻ A ≻ C under both numberings — only the printed numbers differ</text></svg>',
    },
    {
      kind: 'para',
      text: 'The figure shows the same fact without arithmetic: the connecting arrows run straight across without crossing, because no bundle changes rank. Only the printed numbers differ. A utility function is therefore best pictured not as a gauge but as a shelf of removable stickers — peel them off, print new ones in a strictly larger order along the same shelf, and the shelf itself, the ranking, is untouched.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Strictly Increasing Transformation',
      text: 'A function $f$ is said to be strictly increasing if $a > b$ implies $f(a) > f(b)$ for every pair of numbers it accepts. Two numberings are ordinally equivalent when each is a strictly increasing transformation of the other. Thus, $V = f(U)$ with $f$ strictly increasing ranks every pair of bundles exactly as U does.',
    },
    {
      kind: 'derivation',
      title: 'Why Increasing Transformations Preserve The Order',
      statement: 'If U represents the preferences and V = f(U) with f strictly increasing, then V represents the same preferences.',
      steps: [
        { label: 'Take two bundles with a known order', formula: 'A \\succ B', explanation: 'A valid numbering must already separate them.' },
        { label: 'Read the labels', formula: 'U(A) > U(B)', explanation: 'This is what representation means.' },
        { label: 'Push both labels through f', formula: 'f(U(A)) > f(U(B))', explanation: 'Larger inputs map to larger outputs, so the inequality survives.' },
        { label: 'Recognise the new numbering', formula: 'V(A) > V(B)', explanation: 'V is defined as f(U), so it separates the pair in the same direction.' },
        { label: 'Check the ties survive too', formula: 'U(A) = U(B) \\Rightarrow V(A) = V(B)', explanation: 'A strictly increasing rule never splits equal inputs; indifference stays equality.' },
      ],
      result: 'Any strictly increasing transformation of a utility function represents the same preferences: $V(A) > V(B) \\iff U(A) > U(B)$.',
    },
    {
      kind: 'equation',
      latex: 'A \\succ B \\iff U(A) > U(B) \\iff f(U(A)) > f(U(B))',
      note: 'valid for every strictly increasing f — the order survives every renumbering; the arithmetic does not.',
    },
    {
      kind: 'example',
      title: 'Show that V = 10 − U is not a legal renumbering',
      steps: [
        'Take the four labels under U: 16, 15, 12 and 10 for D, B, A and C.',
        'Apply V = 10 − U: the labels become −6, −5, −2 and 0.',
        'Now C carries the largest label and D the smallest — the ranking has reversed: C ≻ D where U said D ≻ C.',
        'Diagnose: f(t) = 10 − t is strictly decreasing, so it swaps every strict preference it touches.',
        'Hence only order-preserving — strictly increasing — transformations may renumber bundles.',
      ],
      answer: 'V = 10 − U reverses the ranking, so it does not represent these preferences',
    },
    {
      kind: 'example',
      title: 'Test the surprising rule V = −1/U on the same bundles',
      steps: [
        'Take the two extreme labels under U: 10 for C and 16 for D.',
        'Push them through V = −1/U: the labels become −0.1 for C and −0.0625 for D.',
        'Compare: −0.0625 > −0.1, so the larger original label still yields the larger new label — D stays above C.',
        'Check the slope: $f(t) = -1/t$ has slope $1/t^{2} > 0$, so f is strictly increasing for positive labels.',
        'Hence even this odd rule is legal: it preserves every ranking while scrambling every number.',
      ],
      answer: 'V = −1/U is strictly increasing on positive labels, so it represents the same preferences',
    },
    {
      kind: 'formula',
      name: 'Invariance Under Increasing Transformations',
      latex: 'V = f(U), \\quad f \\text{ strictly increasing} \\Rightarrow V(A) > V(B) \\iff U(A) > U(B)',
      note: 'the test to apply whenever a candidate renumbering must be checked',
    },
    {
      kind: 'formula',
      name: 'Utility Function Representation',
      latex: 'A \\succ B \\iff U(A) > U(B), \\qquad A \\sim B \\iff U(A) = U(B)',
      note: 'the whole content of a utility function: labels mirror the ranking',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Strictly increasing transformation', def: 'A rule f with a > b implying f(a) > f(b); applied to a utility function it yields an equally valid numbering of the same preferences.' },
        { term: 'Ordinal equivalence', def: 'The relation between two utility functions that rank every pair of bundles identically; each is a strictly increasing transformation of the other.' },
      ],
    },
    { kind: 'heading', text: 'Marginal Utility, Computed Honestly' },
    {
      kind: 'para',
      text: 'One idea from the cardinal era survives into the ordinal world with a modest job: the marginal. Marginal utility is the change in the utility number when consumption of one good rises by one unit, all other goods fixed. Where the numbering is given by a table over units of a single good, marginal utility is a subtraction — the new label minus the old. The honesty lies in reading what the subtraction does and does not tell you.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Marginal Utility',
      text: 'The *marginal utility* of the nth unit of a good is the change in the total utility number when consumption rises from $n - 1$ units to $n$ units. Thus, $MU_{n} = U(n) - U(n-1)$: the gain in the label attributable to the nth unit alone, other goods fixed.',
    },
    {
      kind: 'table',
      caption: 'Total utility and marginal utility from one to five units',
      head: ['Units of the good (n)', 'Total utility U(n)', 'Marginal utility MUₙ'],
      rows: [
        ['1', '10', '—'],
        ['2', '18', '8'],
        ['3', '24', '6'],
        ['4', '28', '4'],
        ['5', '30', '2'],
      ],
    },
    {
      kind: 'derivation',
      title: 'Marginal Utility From A Table',
      statement: 'Compute the marginal utility of each unit from the total-utility table above.',
      steps: [
        { label: 'Fix two neighbouring rows', formula: 'U(2) = 18, \\quad U(1) = 10', explanation: 'Compare the label at two units with the label at one unit.' },
        { label: 'Subtract', formula: 'MU_{2} = 18 - 10 = 8', explanation: 'The second unit raises the number by 8.' },
        { label: 'Repeat down the table', formula: 'MU_{3} = 6, \\quad MU_{4} = 4, \\quad MU_{5} = 2', explanation: 'Each entry is the same subtraction on the row above.' },
        { label: 'Watch the gains', formula: '8 \\to 6 \\to 4 \\to 2', explanation: 'Every gain is 2 smaller than the last — diminishing marginal utility.' },
      ],
      result: 'Marginal utility is 8, 6, 4 and 2 for units two through five: each extra unit adds 2 less than the one before it.',
    },
    {
      kind: 'figure',
      caption: 'Total utility (left) climbs from 10 to 30 but flattens as it climbs, because each vertical step is shorter than the last; the same steps drawn as bars (right) fall from 8 to 6 to 4 to 2. Notice that the first unit has no computed marginal utility, because the table reports nothing at zero units.',
      svg: '<svg viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left panel: total utility curve rising from 10 to 30 and flattening. Right panel: marginal utility bars 8, 6, 4, 2 with a dashed falling line" style="width:100%;height:auto;font-family:system-ui,sans-serif"><text x="196" y="40" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e">Total utility rises by less and less</text><line x1="62" y1="220" x2="330" y2="220" stroke="#5eead4" stroke-width="1.2" opacity="0.5"/><line x1="62" y1="150" x2="330" y2="150" stroke="#5eead4" stroke-width="1.2" opacity="0.5"/><line x1="62" y1="80" x2="330" y2="80" stroke="#5eead4" stroke-width="1.2" opacity="0.5"/><line x1="60" y1="290" x2="332" y2="290" stroke="#166534" stroke-width="1.6"/><line x1="60" y1="290" x2="60" y2="58" stroke="#166534" stroke-width="1.6"/><text x="54" y="224" text-anchor="end" font-size="11" fill="#166534">10</text><text x="54" y="154" text-anchor="end" font-size="11" fill="#166534">20</text><text x="54" y="84" text-anchor="end" font-size="11" fill="#166534">30</text><text x="22" y="174" text-anchor="middle" font-size="11" fill="#65a30d" transform="rotate(-90 22 174)">total utility U</text><line x1="118" y1="290" x2="118" y2="296" stroke="#166534" stroke-width="1.2"/><line x1="170" y1="290" x2="170" y2="296" stroke="#166534" stroke-width="1.2"/><line x1="222" y1="290" x2="222" y2="296" stroke="#166534" stroke-width="1.2"/><line x1="274" y1="290" x2="274" y2="296" stroke="#166534" stroke-width="1.2"/><line x1="326" y1="290" x2="326" y2="296" stroke="#166534" stroke-width="1.2"/><text x="118" y="310" text-anchor="middle" font-size="11" fill="#166534">1</text><text x="170" y="310" text-anchor="middle" font-size="11" fill="#166534">2</text><text x="222" y="310" text-anchor="middle" font-size="11" fill="#166534">3</text><text x="274" y="310" text-anchor="middle" font-size="11" fill="#166534">4</text><text x="326" y="310" text-anchor="middle" font-size="11" fill="#166534">5</text><text x="196" y="326" text-anchor="middle" font-size="11" fill="#65a30d">units of the good per week</text><path d="M118,220 C136,194 152,178 170,164 C188,150 204,134 222,122 C240,110 256,100 274,94 C292,88 308,83 326,80" fill="none" stroke="#16a34a" stroke-width="2.4"/><circle cx="118" cy="220" r="3.6" fill="#16a34a"/><circle cx="170" cy="164" r="3.6" fill="#16a34a"/><circle cx="222" cy="122" r="3.6" fill="#16a34a"/><circle cx="274" cy="94" r="3.6" fill="#16a34a"/><circle cx="326" cy="80" r="3.6" fill="#16a34a"/><text x="126" y="236" font-size="11" fill="#166534">10</text><text x="178" y="180" font-size="11" fill="#166534">18</text><text x="230" y="138" font-size="11" fill="#166534">24</text><text x="282" y="110" font-size="11" fill="#166534">28</text><text x="326" y="66" text-anchor="middle" font-size="11" fill="#166534">30</text><text x="506" y="40" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e">Each extra unit adds less than the last</text><line x1="372" y1="162" x2="640" y2="162" stroke="#5eead4" stroke-width="1.2" opacity="0.5"/><line x1="372" y1="194" x2="640" y2="194" stroke="#5eead4" stroke-width="1.2" opacity="0.5"/><line x1="372" y1="226" x2="640" y2="226" stroke="#5eead4" stroke-width="1.2" opacity="0.5"/><line x1="372" y1="258" x2="640" y2="258" stroke="#5eead4" stroke-width="1.2" opacity="0.5"/><line x1="370" y1="290" x2="642" y2="290" stroke="#166534" stroke-width="1.6"/><line x1="370" y1="290" x2="370" y2="58" stroke="#166534" stroke-width="1.6"/><text x="364" y="166" text-anchor="end" font-size="11" fill="#166534">8</text><text x="364" y="198" text-anchor="end" font-size="11" fill="#166534">6</text><text x="364" y="230" text-anchor="end" font-size="11" fill="#166534">4</text><text x="364" y="262" text-anchor="end" font-size="11" fill="#166534">2</text><text x="346" y="174" text-anchor="middle" font-size="11" fill="#65a30d" transform="rotate(-90 346 174)">marginal utility MU</text><rect x="437" y="162" width="34" height="128" fill="#16a34a"/><rect x="489" y="194" width="34" height="96" fill="#16a34a"/><rect x="541" y="226" width="34" height="64" fill="#16a34a"/><rect x="593" y="258" width="34" height="32" fill="#16a34a"/><text x="454" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">8</text><text x="506" y="184" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">6</text><text x="558" y="216" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">4</text><text x="610" y="248" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">2</text><path d="M454,162 L506,194 L558,226 L610,258" fill="none" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="6,5"/><text x="506" y="132" text-anchor="middle" font-size="11" fill="#ea580c">MU falls by 2 each unit</text><text x="454" y="310" text-anchor="middle" font-size="11" fill="#166534">1→2</text><text x="506" y="310" text-anchor="middle" font-size="11" fill="#166534">2→3</text><text x="558" y="310" text-anchor="middle" font-size="11" fill="#166534">3→4</text><text x="610" y="310" text-anchor="middle" font-size="11" fill="#166534">4→5</text><text x="506" y="326" text-anchor="middle" font-size="11" fill="#65a30d">from one unit of the good to the next</text></svg>',
    },
    {
      kind: 'para',
      text: 'Two honesty notes attach to this table. First, the marginal utility of the first unit cannot be computed, because the table reports nothing at zero units. Second, and more important: the numbers 8, 6, 4 and 2 are facts about this numbering, not immediately about the consumer. Renumber with any strictly increasing transformation and the order of the five rows survives, while the subtractions change completely — Exercise Set 2 makes you run exactly that experiment.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Marginal Utility Depends On The Numbering',
      text: 'Marginal utility answers how-much-does-the-label-rise-by — and labels are arbitrary up to increasing transformation. Two legal numberings of the same preferences can display different marginal-utility patterns, as the squaring experiment in Exercise Set 2 shows. What survives every renumbering is the order of the bundles.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style Work On Transformations',
      text: 'Exam-style questions take two recurring shapes. First: which function represents the same preferences as U — test each candidate for being a strictly increasing transformation, by slope where possible, by two trial labels otherwise. Second: compute marginal utility from a table — subtract exactly as derived, and import no intensity meanings the ordinal view forbids.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Marginal utility', def: 'The change in the utility number when consumption of one good rises by one unit, other goods fixed.' },
        { term: 'Diminishing marginal utility', def: 'The pattern in which each additional unit raises the utility number by less than the previous unit, as with 8, 6, 4, 2.' },
        { term: 'Interpersonal comparison of utility', def: "Any statement setting one person's utility numbers against another's; not made in ordinal theory." },
      ],
    },
    { kind: 'heading', text: 'What The Numbers May And May Not Say' },
    {
      kind: 'para',
      text: 'Collect the whole lesson into one ledger. Fix a single consumer and any one valid numbering U. Within that frame there is a short list of permitted moves and a short list of forbidden ones, and every error in applied consumer theory is an item from the second list used as though it belonged to the first.',
    },
    {
      kind: 'list',
      items: [
        'permitted: compare any two of the consumer’s bundles — the larger label marks the preferred bundle;',
        'permitted: recognise indifference — equal labels mean the consumer cannot rank the two bundles apart;',
        'permitted: renumber freely — any strictly increasing transformation of U describes the very same preferences.',
      ],
    },
    {
      kind: 'list',
      items: [
        'forbidden: intensity claims — a gap of 4 between labels is not four units of extra satisfaction;',
        'forbidden: ratio claims — a label of 24 does not mean twice the satisfaction of a label of 12;',
        'forbidden: interpersonal claims — Ana’s 60 and Ben’s 55 share no scale and cannot be added, subtracted or ranked.',
      ],
    },
    {
      kind: 'para',
      text: 'Why so many prohibitions? Because each guards the same boundary. This theory explains and predicts choice, and choice data reveal order — which bundle was taken, which left. They never reveal how much more satisfaction the winner carried. When later courses want to say more, they must import extra assumptions and declare them openly. The ordinal view is not stinginess; it is bookkeeping that refuses to write down what choice never revealed.',
    },
    {
      kind: 'para',
      text: 'The next lesson turns the numbering into a picture. Fix a utility level, collect every bundle that carries it, and the collection traces a curve — an indifference curve. Families of these curves, together with their slopes, carry the whole modern theory of the consumer, and they are where we go next.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'A bundle A carries the label U(A) = 16 and a bundle B carries U(B) = 12. Under the ordinal view, what may be concluded?',
          options: [
            'A yields exactly 4 more units of satisfaction than B',
            'A is strictly preferred to B',
            'A yields one-third more satisfaction than B',
            'A and B are indifferent, since both labels are positive',
          ],
          answer: 1,
          explain: 'The labels carry order only: 16 above 12 says A ≻ B and nothing more. The first and third options read intensity or ratio meaning into the gap, which the ordinal view forbids; the fourth contradicts the unequal labels.',
        },
        {
          q: "A consumer's preferences are represented by U. Which renumbering is guaranteed to represent the same preferences?",
          options: [
            'V = 100 − U',
            'V = 3U + 5',
            'V = −2U',
            'V = 7, the same number for every bundle',
          ],
          answer: 1,
          explain: 'Multiplying by 3 and adding 5 is strictly increasing, so every ranking survives. Subtracting from 100 and multiplying by −2 are strictly decreasing and reverse the order; the constant 7 flattens every bundle into indifference.',
        },
        {
          q: 'The 1870s economists who built value theory on measurable marginal utility were:',
          options: [
            'Hicks, Allen and Pareto',
            'Smith, Ricardo and Mill',
            'Jevons, Menger and Walras',
            'Marshall, Keynes and Samuelson',
          ],
          answer: 2,
          explain: 'Jevons (1871), Menger (1871) and Walras (1874) are the marginalists who treated utility as measurable. Hicks and Allen, following Pareto, belong to the ordinal turn; Smith, Ricardo and Mill are classicals; the last trio are later names.',
        },
        {
          q: 'A table gives U(1) = 10, U(2) = 18, U(3) = 24, U(4) = 28 and U(5) = 30. The marginal utility of the fourth unit is:',
          options: ['28', '6', '4', '2'],
          answer: 2,
          explain: 'The marginal utility of the fourth unit is U(4) − U(3) = 28 − 24 = 4. The label 28 is the total at four units; 6 belongs to the third unit and 2 to the fifth.',
        },
        {
          q: "Ana's numbering puts her favourite bundle at 60; Ben's numbering puts his at 55. Under the ordinal view:",
          options: [
            'Ana enjoys her bundle more than Ben enjoys his',
            'Ben is worse off by exactly 5 utils',
            'the two numbers cannot be compared across people',
            'both numberings should be rescaled to a common unit',
          ],
          answer: 2,
          explain: 'Each numbering is a private, unit-free labelling with no common zero, unit or connecting rule. Rescaling cannot create one: interpersonal comparisons are simply not made in this theory.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises',
      sets: [
        {
          level: 'L3',
          questions: [
            {
              q: 'A consumer chooses between food F and entertainment E, with bundles P = (3, 4), Q = (2, 6), R = (4, 2) and S = (6, 1). Under U = F·E, rank the four bundles and identify any tie.',
              solution: [
                'Compute the label for each bundle: P gives 3 × 4 = 12, Q gives 2 × 6 = 12, R gives 4 × 2 = 8 and S gives 6 × 1 = 6.',
                'Compare: P and Q share the top label 12, so P ~ Q — the consumer is indifferent between them.',
                'Now R at 8 and S at 6 follow in order.',
                'Hence the full ranking is P ~ Q ≻ R ≻ S, with no strict winner between P and Q.',
              ],
              answer: 'P ~ Q ≻ R ≻ S, tied at U = 12',
              figures: [
                {
                  caption: 'Bar heights are the labels under U = F·E: P and Q tie at 12, while R carries 8 and S carries 6.',
                  svg: '<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart of U equals F times E for bundles P, Q, R and S: P and Q tie at 12, R is 8, S is 6" style="width:100%;height:auto;font-family:system-ui,sans-serif"><text x="210" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">U = F·E over four bundles</text><line x1="50" y1="210" x2="398" y2="210" stroke="#166534" stroke-width="1.5"/><line x1="50" y1="210" x2="50" y2="58" stroke="#166534" stroke-width="1.5"/><rect x="70" y="60" width="48" height="150" fill="#16a34a"/><rect x="146" y="60" width="48" height="150" fill="#16a34a"/><rect x="222" y="110" width="48" height="100" fill="#0f766e"/><rect x="298" y="135" width="48" height="75" fill="#65a30d"/><text x="94" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">12</text><text x="170" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">12</text><text x="246" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">8</text><text x="322" y="127" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">6</text><line x1="70" y1="60" x2="194" y2="60" stroke="#ea580c" stroke-width="1.6" stroke-dasharray="6,5"/><text x="202" y="52" font-size="11" fill="#ea580c">P ~ Q: a tie at 12</text><text x="94" y="228" text-anchor="middle" font-size="11" fill="#166534">P (3, 4)</text><text x="170" y="228" text-anchor="middle" font-size="11" fill="#166534">Q (2, 6)</text><text x="246" y="228" text-anchor="middle" font-size="11" fill="#166534">R (4, 2)</text><text x="322" y="228" text-anchor="middle" font-size="11" fill="#166534">S (6, 1)</text><text x="28" y="134" text-anchor="middle" font-size="11" fill="#65a30d" transform="rotate(-90 28 134)">U = F·E</text></svg>',
                },
              ],
            },
            {
              q: 'For the same bundles, take the renumbering V = 2U + 7. Compute the new labels and verify that the ranking is unchanged. Why must it be?',
              solution: [
                'Push each old label through the rule: 12 maps to 31 (for P and Q), 8 maps to 23 (R) and 6 maps to 19 (S).',
                'Check the new order: P and Q tie at 31, then R at 23, then S at 19 — identical grouping as under U.',
                'Recall the test: f(t) = 2t + 7 is strictly increasing — a larger input always returns a larger output.',
                'So whenever U(X) > U(Y), the new labels obey V(X) = 2U(X) + 7 > 2U(Y) + 7 = V(Y); ties survive too.',
                'Hence V represents exactly the same preferences — only the printed numbers differ.',
              ],
              answer: 'V gives 31, 31, 23, 19; the ranking is unchanged because f(t) = 2t + 7 is strictly increasing',
            },
            {
              q: 'The total utility from 1 to 5 units of a good is 10, 18, 24, 28 and 30. Compute the marginal utility of each unit from the second onward, and describe the pattern.',
              solution: [
                'Take neighbouring rows and subtract: the second unit gives 18 − 10 = 8.',
                'Now the third: 24 − 18 = 6; the fourth: 28 − 24 = 4; the fifth: 30 − 28 = 2.',
                'Check the sequence: 8, 6, 4, 2 — each gain is 2 smaller than the one before.',
                'So marginal utility diminishes steadily; total utility still rises, from 10 to 30, but at a shrinking pace.',
                'Hence MU = 8, 6, 4, 2 for units 2 to 5; the first unit has no computable MU, since U(0) is not given.',
              ],
              answer: 'MU₂ = 8, MU₃ = 6, MU₄ = 4, MU₅ = 2 — diminishing by 2 per unit',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'An analyst squares the numbering: W = U², with U the table 10, 18, 24, 28, 30. Compute marginal utility under W and explain what the comparison teaches about ordinal utility.',
              solution: [
                'Take the squares: 100, 324, 576, 784 and 900.',
                'Subtract neighbours: 324 − 100 = 224, 576 − 324 = 252, 784 − 576 = 208 and 900 − 784 = 116.',
                'Check the pattern: 224, 252, 208, 116 — it rises and then falls; it does not diminish steadily.',
                'Yet W is strictly increasing on positive labels, so it represents exactly the same preferences as U.',
                'Hence diminishing marginal utility is a statement about a chosen numbering, not about the preference order; only the order of bundles is invariant.',
              ],
              answer: 'MU under W is 224, 252, 208, 116 — a different pattern under the same preferences',
            },
            {
              q: 'U has positive labels. Which of these renumberings are strictly increasing and represent the same preferences: (i) U + 10; (ii) −U; (iii) −1/U; (iv) U²?',
              solution: [
                'Take a trial pair of labels, 10 < 16, and ask whether each rule preserves the order.',
                'Rule (i): 10 < 16 maps to 20 < 26 — order preserved; adding a constant never reverses an inequality.',
                'Rule (ii): 10 < 16 maps to −10 > −16 — order reversed; multiplying by −1 is strictly decreasing.',
                'Rule (iii): 10 < 16 maps to −0.1 < −0.0625 — order preserved; the slope of −1/t is 1/t² > 0 for t > 0.',
                'Rule (iv): 10 < 16 maps to 100 < 256 — order preserved on positive labels.',
                'Hence (i), (iii) and (iv) are valid renumberings; (ii) reverses every strict preference.',
              ],
              answer: '(i), (iii) and (iv) preserve the ranking; (ii) does not',
            },
            {
              q: 'Your roommate announces: my utility from this bundle is 60 and yours is only 40, so I enjoy it more. Write the honest ordinal reply.',
              solution: [
                'Split the claim: within one person, labels rank that person’s own bundles; across people, they carry no common scale.',
                'Take the numbers: 60 and 40 come from two different numberings, with no shared zero, unit or connecting transformation.',
                'So no operation — subtraction, ratio or ranking — is defined between them; the phrase 20-more-enjoyment has no content in this theory.',
                'Check what would be needed: interpersonal comparison requires extra assumptions from outside ordinal theory, stated openly.',
                'Hence each of us can rank our own bundles, and nothing in the theory compares my labels with yours.',
              ],
              answer: 'The comparison is meaningless under the ordinal view — numberings are private, and interpersonal comparisons are not made',
            },
          ],
        },
      ],
    },
  ],
}

const lesson3: Lesson = {
  id: 'micro-indifference-geometry',
  number: '1.3',
  title: 'Indifference Geometry',
  concepts: [
    'indifference curve as a level set',
    'the indifference map and the better direction',
    'marginal rate of substitution',
    'diminishing MRS and convexity',
    'the three geometric prohibitions',
    'perfect substitutes',
    'perfect complements',
    'goods, bads and neutral goods',
  ],
  objectives: [
    'Define an indifference curve as a level set of a utility function and read a full preference map, including the northeast better direction',
    'Compute the arc MRS between successive bundles from a table and the point MRS from a utility function as a ratio of marginal utilities',
    'Explain diminishing MRS through changing relative abundance and state the convexity assumption that expresses it',
    'Prove the three prohibitions — crossing, thickening, upward slope — from the axioms of transitivity and monotonicity of Lesson 1.1',
    'Recognise and sketch the special shapes: perfect substitutes, perfect complements, and a good paired with a bad or a neutral good',
  ],
  prerequisites: ['micro-utilitys-ordinal-honesty'],
  blocks: [
    { kind: 'para', text: 'Lesson 1.2 ended with the ordinalist\'s credo: utility numbers rank bundles and nothing more. If all we keep is the ranking, then even the numbers can go, and what remains is a picture. This lesson draws that picture. Nearly every result in the theory of consumer choice that follows is read off it, so the small investment in geometry made now pays for the rest of the chapter.' },
    { kind: 'para', text: 'We stay in the two-good world of Lesson 1.1. The consumer chooses bundles of two goods, E and F. A bundle is written $(F, E)$ — units of F first, units of E second — so the pair is read exactly as the graph reads: across first, then up. Two of the axioms met there, **transitivity** and **monotonicity**, will reappear below not as algebra but as three things a drawn curve is forbidden to do. Completeness plays its part quietly: because every pair of bundles can be compared, every bundle sits on some indifference curve somewhere in the plane.' },
    { kind: 'heading', text: 'The Indifference Curve Defined' },
    { kind: 'para', text: 'Take any utility function $U(F, E)$ — a device that ranks bundles and measures nothing — and fix one of its values, say the level $\\bar{u}$. The bundles that earn exactly this value trace out a curve. Before drawing anything, the idea deserves its formal statement.' },
    { kind: 'callout', tone: 'definition', title: 'Indifference curve', text: 'A set of bundles is said to be an **indifference curve** if the consumer is exactly indifferent between every pair of bundles in it. Equivalently, an indifference curve is a level set of the utility function: the set of all bundles at which utility equals one fixed value $\\bar{u}$.' },
    { kind: 'para', text: 'Thus, $I_{\\bar{u}} = \\{(F, E) : U(F, E) = \\bar{u}\\}$. The phrase **level set** is borrowed from cartography. Think of $U$ as the altitude of a smooth hill and of each indifference curve as a contour line joining points of equal height. Walk along a contour and you neither climb nor descend; trade along an indifference curve and the consumer neither gains nor loses. What the contour map of a hill does for a surveyor, the indifference map does for the economist.' },
    { kind: 'equation', latex: 'I_{\\bar{u}} = \\{(F, E) : U(F, E) = \\bar{u}\\}', note: 'The indifference curve at level $\\bar{u}$: read it as "all bundles $(F, E)$ at which utility equals the fixed value $\\bar{u}$".' },
    { kind: 'para', text: 'For example, take the illustrative utility $U = E \\times F$ and fix the level $\\bar{u} = 10$. Four bundles that qualify are:' },
    { kind: 'list', items: ['the bundle $(1, 10)$ — one unit of F, ten of E — where $U = 10 \\times 1 = 10$;', 'the bundle $(2, 5)$ — two units of F, five of E — where $U = 5 \\times 2 = 10$;', 'the bundle $(3, 3.3)$ — three units of F, about 3.3 of E — where $U = 3.3 \\times 3 = 9.9$, the small gap being pure rounding (E is exactly $10/3$ units here);', 'the bundle $(4, 2.5)$ — four units of F, two and a half of E — where $U = 2.5 \\times 4 = 10$.'], ordered: true, marker: 'roman' },
    { kind: 'para', text: 'All four bundles tie, so all four sit on one curve: the level-10 curve. One curve answers the question "which bundles tie with this one?" for a single starting bundle. The consumer\'s entire preference structure is the whole family of such curves, one for every value of $U$ — the **indifference map** (or preference map). Monotonicity — more is better — orders the family: any curve lying everywhere to the northeast of another carries strictly higher utility. In the figure below, $U_1 < U_2 < U_3$, and the arrow marked **better** points the way utility grows: toward more of both goods. Notice what the arrow does not say. It does not say by how much. Ordinal honesty forbids reading distances between curves as amounts of utility: a curve three times farther out is not "three times as good", only better.' },
    { kind: 'figure', caption: 'The preference map of the illustrative utility U = E × F. Three level curves are drawn, U₁ < U₂ < U₃, and the arrow better marks the northeast direction in which utility rises — more of both goods, by however much we never claim. The middle curve U₂ is traced through four bundles, A = (1, 10), B = (2, 5), C = (3, 3.3) and D = (4, 2.5), all on the level U = 10. The dashed staircase beneath the curve records each move — one more F paid for in E — and the MRS read between successive bundles falls: 5, then 1.7, then 0.8.', svg: '<svg viewBox="0 0 560 400" width="100%" style="height:auto" role="img" aria-label="An indifference map with three curves U1, U2 and U3, a northeast arrow marked better, and four labelled bundles A, B, C and D on the middle curve with the marginal rate of substitution read between successive bundles"><rect x="0" y="0" width="560" height="400" fill="#ffffff"/><defs><marker id="axA" markerWidth="9" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#16a34a"/></marker><marker id="acA" markerWidth="9" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#ea580c"/></marker></defs><g stroke="#5eead4" stroke-width="1" stroke-dasharray="3 4" opacity="0.55"><line x1="156" y1="46" x2="156" y2="350"/><line x1="242" y1="46" x2="242" y2="350"/><line x1="328" y1="46" x2="328" y2="350"/><line x1="414" y1="46" x2="414" y2="350"/><line x1="500" y1="46" x2="500" y2="350"/><line x1="70" y1="70" x2="548" y2="70"/><line x1="70" y1="126" x2="548" y2="126"/><line x1="70" y1="182" x2="548" y2="182"/><line x1="70" y1="238" x2="548" y2="238"/></g><line x1="70" y1="350" x2="543" y2="350" stroke="#16a34a" stroke-width="2.2" marker-end="url(#axA)"/><line x1="70" y1="350" x2="70" y2="45" stroke="#16a34a" stroke-width="2.2" marker-end="url(#axA)"/><g stroke="#16a34a" stroke-width="1.6"><line x1="156" y1="350" x2="156" y2="356"/><line x1="242" y1="350" x2="242" y2="356"/><line x1="328" y1="350" x2="328" y2="356"/><line x1="414" y1="350" x2="414" y2="356"/><line x1="500" y1="350" x2="500" y2="356"/><line x1="70" y1="294" x2="76" y2="294"/><line x1="70" y1="238" x2="76" y2="238"/><line x1="70" y1="182" x2="76" y2="182"/><line x1="70" y1="126" x2="76" y2="126"/><line x1="70" y1="70" x2="76" y2="70"/></g><g font-size="10.5" fill="#166534" text-anchor="middle"><text x="156" y="369">1</text><text x="242" y="369">2</text><text x="328" y="369">3</text><text x="414" y="369">4</text><text x="500" y="369">5</text><text x="64" y="298" text-anchor="end">2</text><text x="64" y="242" text-anchor="end">4</text><text x="64" y="186" text-anchor="end">6</text><text x="64" y="130" text-anchor="end">8</text><text x="64" y="74" text-anchor="end">10</text></g><path d="M 108.7 101.1 C 109.5 109, 111.5 118, 113 126 C 123 178, 148 227.6, 156 238 C 174 261.4, 224 288.1, 242 294 C 266 301.8, 304 309.2, 328 312.7 C 354 316.5, 388 319.9, 414 322 C 442 324.3, 472 326.1, 500 327.6 C 508 328, 518 328.5, 525.8 328.9" fill="none" stroke="#65a30d" stroke-width="2.2"/><path d="M 242 70 C 254 89.5, 275 115.6, 285 126 C 298 139.5, 316 154.5, 328 163.2 C 352 180.6, 390 200.2, 414 210 C 440 220.6, 474 231.2, 500 238 C 509 239.7, 518 242, 525.8 244.4" fill="none" stroke="#0f766e" stroke-width="2.2"/><path d="M 151.7 55.2 C 153.2 60.6, 155 66.7, 156 70 C 176 135.1, 224 195.3, 242 210 C 260 224.7, 312 251.2, 328 257.6 C 348 264.2, 394 275.9, 414 280 C 436 284.5, 478 291.1, 500 294 C 512 295.6, 517.8 296.3, 525.8 297.2" fill="none" stroke="#16a34a" stroke-width="2.6"/><g stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 4" fill="none"><path d="M 156 70 L 156 210 L 242 210"/><path d="M 242 210 L 242 257.6 L 328 257.6"/><path d="M 328 257.6 L 328 280 L 414 280"/></g><g font-size="10.5" font-weight="bold" fill="#d97706" text-anchor="middle"><text x="199" y="226">MRS = 5</text><text x="285" y="273">MRS = 1.7</text><text x="371" y="296">MRS = 0.8</text></g><g fill="#ea580c" stroke="#ffffff" stroke-width="1.3"><circle cx="156" cy="70" r="4"/><circle cx="242" cy="210" r="4"/><circle cx="328" cy="257.6" r="4"/><circle cx="414" cy="280" r="4"/></g><g font-size="11" font-weight="bold" fill="#166534"><text x="147" y="76" text-anchor="end">A</text><text x="251" y="206">B</text><text x="337" y="251">C</text><text x="423" y="296">D</text></g><line x1="330" y1="120" x2="410" y2="64" stroke="#ea580c" stroke-width="2.4" marker-end="url(#acA)"/><text x="418" y="80" font-size="12.5" font-weight="bold" fill="#ea580c">better</text><text x="418" y="95" font-size="10.5" fill="#65a30d">more of both</text><g font-size="12" font-weight="bold"><text x="524" y="318" fill="#65a30d">U₁</text><text x="524" y="288" fill="#16a34a">U₂</text><text x="524" y="236" fill="#0f766e">U₃</text></g><text x="300" y="388" font-size="11.5" fill="#166534" text-anchor="middle">good F (units)</text><text x="30" y="196" font-size="11.5" fill="#166534" text-anchor="middle" transform="rotate(-90 30 196)">good E (units)</text></svg>' },
    { kind: 'para', text: 'The figure also traces the level-10 curve through the four marked bundles A, B, C and D, and the dashed staircase under it records the trade between each successive pair — a vertical drop of E surrendered, then a horizontal step of F gained. Naming that trade-off precisely is the business of the next section, and it is the single most useful number on the whole diagram.' },
    { kind: 'callout', tone: 'insight', title: 'Contour lines, not amounts', text: 'Relabel every utility value by its square — or its double, or any strictly increasing rule — and not one curve in the figure moves. The picture stores order and trade-offs, never amounts: a curve farther out is only better, not "better by so much". This is Lesson 1.2\'s ordinal honesty made visible. The map is the meaning; the numbers on the labels are bookkeeping.' },
    { kind: 'terms', items: [
      { term: 'Indifference curve', def: 'The set of all bundles among which the consumer is exactly indifferent; geometrically, a level set of the utility function.' },
      { term: 'Indifference map', def: 'The family of all of a consumer\'s indifference curves, one for each utility level; also called a preference map.' },
      { term: 'Level set', def: 'All bundles at which a function takes one fixed value; for utility, one indifference curve.' },
    ] },
    { kind: 'heading', text: 'Reading the Slope: The Marginal Rate of Substitution' },
    { kind: 'para', text: 'Every indifference curve in the figure slopes downward. This is forced, not decorative: holding utility fixed, the only way to enjoy more F is to give up some E, and monotonicity guarantees the trade must run this way. But down is not a number. The useful question is: how much E per unit of F?' },
    { kind: 'para', text: 'The answer differs from point to point, and it is worth reading off the figure before defining anything. The move from A to B gives up 5 units of E to gain 1 unit of F. The move from C to D, on the very same curve, gives up only 0.8 units of E for the same single unit of F. The rate at which the consumer trades E for F while staying indifferent is the central concept of the chapter, and it gets a formal definition at once.' },
    { kind: 'callout', tone: 'definition', title: 'Marginal rate of substitution', text: 'The **marginal rate of substitution of F for E** (MRS) at a bundle is the maximum amount of good E the consumer will give up for one more unit of good F while remaining exactly as well off. Geometrically it is the magnitude of the indifference curve\'s slope at that bundle — the steepness of the trade, reported as a positive number of units of E per unit of F.' },
    { kind: 'para', text: 'Thus, $\\text{MRS} = |\\Delta E| / |\\Delta F|$ when the rate is read between two nearby bundles on one curve — the **arc MRS**. Because the curve falls, its slope is negative, and the MRS is defined as the magnitude of that slope: the slope from A to B is $-5$, while the MRS on that arc is 5. Between B and C the MRS is 1.7; between C and D it is 0.8. The sign convention matters enough to box.' },
    { kind: 'callout', tone: 'warn', title: 'Slope or MRS?', text: 'The slope of an indifference curve is negative; the MRS is its magnitude, a positive count of units of E per unit of F. Exam-style options routinely offer both $-5$ and $5$ for the same curve — only the magnitude is the MRS. And do not confuse the MRS with a price ratio: prices belong to the budget line, which arrives in the next lesson.' },
    { kind: 'table', caption: 'The level-10 curve of U = E × F: reading the arc MRS between successive bundles', head: ['Move', 'Bundle reached (F, E)', 'E given up', 'F gained', 'MRS (E per F)'], rows: [['A (start)', '(1, 10)', '—', '—', '—'], ['A to B', '(2, 5)', '5', '1', '5'], ['B to C', '(3, 3.3)', '1.7', '1', '1.7'], ['C to D', '(4, 2.5)', '0.8', '1', '0.8']] },
    { kind: 'example', title: 'Compute the arc MRS along the level-10 curve of $U = E \\times F$ and describe its pattern.', steps: ['Take the first move, A to B: F rises from 1 to 2 while E falls from 10 to 5, so the consumer gives up 5 units of E for 1 unit of F.', 'So the arc MRS on this stretch is $5/1 = 5$ units of E per unit of F.', 'Now repeat: from B to C the consumer gives up $5 - 3.3 = 1.7$ units of E for one more F, an MRS of 1.7; from C to D, $3.3 - 2.5 = 0.8$.', 'Hence the arc MRS runs 5, then 1.7, then 0.8 — it falls at every step along the curve.'], answer: 'Arc MRS = 5, 1.7 and 0.8 over the three successive moves: it diminishes throughout.' },
    { kind: 'para', text: 'The table does everything with arithmetic on bundles. When a utility function is available, the same number falls out of calculus in one line, as a ratio of marginal utilities — the form to reach for in exam-style problems whenever $U$ is given.' },
    { kind: 'derivation', title: 'The slope of an indifference curve as a ratio of marginal utilities', statement: 'Along an indifference curve utility is constant, which pins down how E must change when F changes; solving the condition gives the MRS as a ratio of marginal utilities.', steps: [
      { label: 'Fix the level', formula: 'dU = 0', explanation: 'Staying on one indifference curve means utility does not change: the total change dU must vanish.' },
      { label: 'Expand the total change', formula: 'dU = MU_E \\, dE + MU_F \\, dF', explanation: 'A small move $(dF, dE)$ changes utility through both goods: each marginal utility times the change in its own good.' },
      { label: 'Impose the level condition', formula: 'MU_E \\, dE = -MU_F \\, dF', explanation: 'Put $dU = 0$ and collect terms: this is precisely the requirement that the move stays on the curve.' },
      { label: 'Read off the slope', formula: '\\frac{dE}{dF} = -\\frac{MU_F}{MU_E}', explanation: 'Divide through by $dF$: the slope of the indifference curve equals minus the ratio of marginal utilities.' },
    ], result: 'The MRS is the magnitude of the slope: $\\text{MRS} = MU_F / MU_E$ — the marginal utility of the good received, divided by the marginal utility of the good surrendered.' },
    { kind: 'formula', name: 'Marginal rate of substitution (arc form)', latex: '\\text{MRS} = \\frac{|\\Delta E|}{|\\Delta F|}', note: 'Units of E surrendered per unit of F gained, read between two bundles on one curve — the table form.' },
    { kind: 'formula', name: 'MRS as a ratio of marginal utilities', latex: '\\text{MRS} = \\frac{MU_F}{MU_E}', note: 'The point form: use whenever a utility function is given; it is the magnitude of the curve\'s slope at the bundle.' },
    { kind: 'example', title: 'For $U = E \\times F$, find the MRS at each of the four bundles A, B, C and D, and check the pattern against the arc numbers.', steps: ['Split the utility function: one more unit of E multiplies the existing F, so $MU_E = F$; one more unit of F multiplies the existing E, so $MU_F = E$.', 'Take the ratio: $\\text{MRS} = MU_F / MU_E = E/F$.', 'Now evaluate at the four bundles: $10/1 = 10$, $5/2 = 2.5$, $3.3/3 = 1.1$ and $2.5/4 = 0.63$ (exactly 0.625).', 'Hence the point MRS falls steeply along the curve — 10, 2.5, 1.1, 0.63 — the same collapsing pattern as the arc numbers 5, 1.7, 0.8 read between the same bundles.'], answer: 'MRS = 10, 2.5, 1.1 and 0.63 at A, B, C, D: diminishing, like the arc MRS.' },
    { kind: 'terms', items: [
      { term: 'Marginal rate of substitution (MRS)', def: 'The amount of good E the consumer will give up for one more unit of good F while remaining indifferent; the magnitude of the indifference curve\'s slope.' },
      { term: 'Arc MRS', def: 'The MRS measured between two specific bundles on one curve: units of E surrendered divided by units of F gained.' },
    ] },
    { kind: 'heading', text: 'Diminishing MRS: Why Curves Bow Toward the Origin' },
    { kind: 'para', text: 'Both readings of the table tell one story: as F accumulates along the curve, each additional unit of F is worth less and less E. The consumer at A holds 10 units of E against a single unit of F — E is abundant, F is scarce — and she will part with five whole units of E for a second F. At D she holds 2.5 E against 4 F: the tables have turned. F is now the plentiful good, and a fifth unit of F is worth barely 0.8 E. Willingness to trade tracks **relative abundance**, not any intrinsic "value" lodged in the goods: the same consumer, on the same curve, trades at wildly different rates at its two ends.' },
    { kind: 'para', text: 'A curve along which the MRS falls is **bowed toward the origin** — convex to the origin. Draw the chord joining any two of its points and the curve sags below the chord: loosely, balanced mixtures appeal more than extreme bundles do. The staircase in the first figure is the visual proof — each horizontal step buys one more F, each vertical drop is the E paid for it, and the drops shrink from 5 to 1.7 to 0.8 as the steps run rightward. Formally:' },
    { kind: 'callout', tone: 'definition', title: 'Convexity of preferences', text: 'Preferences over E and F are said to be **convex** when every mixture of two indifferent bundles is at least as good as either bundle: if $U(A) = U(B)$, then $U(tA + (1-t)B) \\ge U(A)$ for every $0 \\le t \\le 1$. For smooth preferences this is equivalent to a diminishing MRS — indifference curves bowing toward the origin.' },
    { kind: 'para', text: 'For the running example the pattern can be verified symbolically in two moves.' },
    { kind: 'derivation', title: 'Diminishing MRS along the level-10 curve', statement: 'For $U = E \\times F$, the point MRS shrinks as F accumulates along a fixed indifference curve.', steps: [
      { label: 'Solve for E on the curve', formula: 'E = \\frac{10}{F}', explanation: 'On the level-10 curve, E times F equals 10, so E is a decreasing function of F along the curve.' },
      { label: 'Substitute into the MRS', formula: '\\text{MRS} = \\frac{E}{F} = \\frac{10}{F^2}', explanation: 'The MRS for this utility is $E/F$; replacing E by $10/F$ expresses it in terms of F alone.' },
      { label: 'Watch it fall', formula: 'F = 1, 2, 3, 4 \\Rightarrow \\text{MRS} = 10, 2.5, 1.11, 0.63', explanation: 'Evaluating at the four table bundles, the MRS collapses by an order of magnitude as F runs from 1 to 4.' },
    ], result: 'Along the level-10 curve the MRS equals $10/F^2$, which falls as $F$ rises — diminishing MRS, the signature of convexity.' },
    { kind: 'para', text: 'One caution completes the picture. The prohibitions of the next section are logical: they follow from the axioms, and no consumer whose preferences satisfy Lesson 1.1 can draw a map that breaks them. **Convexity is different.** It is an extra assumption — standard, because it delivers the well-behaved tangencies the rest of demand theory needs, but not forced by logic.' },
    { kind: 'callout', tone: 'exam', title: 'The concave trap', text: 'An exam-style favourite shows a curve bowed away from the origin — a rising MRS — and asks whether it can be an indifference curve. It can: it violates no axiom, only the convexity assumption, and would describe a consumer who prefers extremes to any mixture. When a question asks which map is impossible, the answer is never the concave curve; it is the crossed, thickened or upward-sloping one.' },
    { kind: 'terms', items: [
      { term: 'Diminishing MRS', def: 'The property that the MRS falls as F accumulates along an indifference curve, so that curves bow toward the origin.' },
      { term: 'Convexity (of preferences)', def: 'The assumption that a mixture of two indifferent bundles is at least as good as either; for smooth preferences, equivalent to diminishing MRS.' },
    ] },
    { kind: 'heading', text: 'What the Curves Must Never Do' },
    { kind: 'para', text: 'Three shapes never appear in a single consumer\'s map. Each prohibition is an axiom of Lesson 1.1 returning in geometric dress, and each can be tested in one diagram — which is exactly why examinations love them.' },
    { kind: 'para', text: '**Curves must never cross.** Suppose two curves of the same map met at a bundle X, as in panel (a) below. Pick a bundle P on the upper curve and a bundle Q on the lower curve with P to the northeast of Q. Because P and X share a curve, the consumer is indifferent between them; because X and Q share a curve, she is indifferent between those two as well. Transitivity chains the two indifferences into a verdict: P is indifferent to Q. But P contains more of both goods than Q, so monotonicity insists she strictly prefers P. She would then be indifferent between two bundles while strictly preferring one of them — a contradiction. Run the argument at any crossing and every crossing is outlawed.' },
    { kind: 'para', text: '**Curves must never thicken.** If a whole band — a strip of positive width, as in panel (b) — counted as a single indifference curve, then within it one could find a bundle P strictly to the northeast of another bundle Q. Both lie in the band, so the consumer is indifferent between them; but P has more of at least one good and no less of the other, which monotonicity forbids. Indifference is a knife-edge: a curve may bend, but it cannot have area.' },
    { kind: 'para', text: '**Curves must never slope upward.** Along a rising segment, as in panel (c), moving to the right increases E and F at once — the consumer gains in both goods yet, by staying on the curve, is meant to be no better off. Monotonicity is contradicted again. Downward slope is not a stylistic choice; it is exactly what "more F must be paid for in E" asserts. The figure below collects the three impossibilities side by side.' },
    { kind: 'list', items: ['No two curves of one map may cross — transitivity.', 'No curve may have thickness — monotonicity.', 'No segment may slope upward — monotonicity.'], ordered: false, marker: 'disc' },
    { kind: 'figure', caption: 'The three prohibitions. Panel (a): two curves of the same map cross at X; P on the upper curve is indifferent to X, X is indifferent to Q, so transitivity forces P indifferent to Q — yet P offers more of both goods than Q. Panel (b): inside a thick band a northeastern bundle P would be indifferent to a southwestern one Q, contradicting monotonicity. Panel (c): climbing an upward-sloping curve delivers more F and more E with no gain in utility — monotonicity again. None of the three can belong to a valid indifference map.', svg: '<svg viewBox="0 0 810 300" width="100%" style="height:auto" role="img" aria-label="Three panels of impossible indifference curves: two curves crossing at a bundle, a thick indifference band, and an upward-sloping curve, each violating an axiom"><rect x="0" y="0" width="810" height="300" fill="#ffffff"/><defs><marker id="axC" markerWidth="9" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#16a34a"/></marker></defs><text x="64" y="40" font-size="13" font-weight="bold" fill="#dc2626">✗</text><text x="80" y="40" font-size="12.5" font-weight="bold" fill="#166534">Never: curves that cross</text><text x="64" y="54" font-size="10.5" fill="#65a30d">transitivity is broken</text><line x1="60" y1="240" x2="245" y2="240" stroke="#16a34a" stroke-width="2" marker-end="url(#axC)"/><line x1="60" y1="240" x2="60" y2="74" stroke="#16a34a" stroke-width="2" marker-end="url(#axC)"/><path d="M 75 90 C 110 135, 150 160, 245 210" fill="none" stroke="#0f766e" stroke-width="2.2"/><path d="M 75 140 C 130 155, 190 168, 245 175" fill="none" stroke="#dc2626" stroke-width="2.2"/><circle cx="154" cy="159" r="7" fill="none" stroke="#dc2626" stroke-width="2"/><circle cx="154" cy="159" r="3" fill="#dc2626"/><text x="147" y="174" font-size="11" font-weight="bold" fill="#dc2626" text-anchor="end">X</text><circle cx="194" cy="167" r="3.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/><circle cx="194" cy="183" r="3.5" fill="#0f766e" stroke="#ffffff" stroke-width="1.2"/><line x1="194" y1="167" x2="194" y2="183" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="4 3"/><text x="202" y="157" font-size="11" font-weight="bold" fill="#166534">P</text><text x="194" y="200" font-size="11" font-weight="bold" fill="#166534" text-anchor="middle">Q</text><text x="155" y="262" font-size="10.5" fill="#166534" text-anchor="middle">F (units)</text><text x="32" y="153" font-size="10.5" fill="#166534" text-anchor="middle" transform="rotate(-90 32 153)">E (units)</text><text x="344" y="40" font-size="13" font-weight="bold" fill="#dc2626">✗</text><text x="360" y="40" font-size="12.5" font-weight="bold" fill="#166534">Never: a thick band</text><text x="344" y="54" font-size="10.5" fill="#65a30d">monotonicity is broken</text><line x1="340" y1="240" x2="525" y2="240" stroke="#16a34a" stroke-width="2" marker-end="url(#axC)"/><line x1="340" y1="240" x2="340" y2="74" stroke="#16a34a" stroke-width="2" marker-end="url(#axC)"/><path d="M 352 96 C 400 130, 460 168, 518 202 L 518 232 C 460 202, 400 160, 352 138 Z" fill="#ffedd5" stroke="none"/><path d="M 352 96 C 400 130, 460 168, 518 202" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M 352 138 C 400 160, 460 202, 518 232" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6 4"/><circle cx="460" cy="175" r="3.5" fill="#ea580c" stroke="#ffffff" stroke-width="1.2"/><circle cx="460" cy="195" r="3.5" fill="#ea580c" stroke="#ffffff" stroke-width="1.2"/><line x1="460" y1="175" x2="460" y2="195" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="4 3"/><text x="453" y="181" font-size="11" font-weight="bold" fill="#166534" text-anchor="end">P</text><text x="447" y="206" font-size="11" font-weight="bold" fill="#166534" text-anchor="end">Q</text><text x="435" y="262" font-size="10.5" fill="#166534" text-anchor="middle">F (units)</text><text x="312" y="153" font-size="10.5" fill="#166534" text-anchor="middle" transform="rotate(-90 312 153)">E (units)</text><text x="624" y="40" font-size="13" font-weight="bold" fill="#dc2626">✗</text><text x="640" y="40" font-size="12.5" font-weight="bold" fill="#166534">Never: an upward slope</text><text x="624" y="54" font-size="10.5" fill="#65a30d">monotonicity is broken</text><line x1="620" y1="240" x2="795" y2="240" stroke="#16a34a" stroke-width="2" marker-end="url(#axC)"/><line x1="620" y1="240" x2="620" y2="74" stroke="#16a34a" stroke-width="2" marker-end="url(#axC)"/><path d="M 632 210 C 680 193, 740 163, 790 140" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6 4"/><circle cx="662" cy="198" r="3.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/><circle cx="759" cy="154" r="3.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/><text x="657" y="193" font-size="11" font-weight="bold" fill="#166534" text-anchor="end">R</text><text x="766" y="166" font-size="11" font-weight="bold" fill="#166534">S</text><text x="630" y="118" font-size="10.5" fill="#166534">more F and more E, no better?</text><text x="710" y="262" font-size="10.5" fill="#166534" text-anchor="middle">F (units)</text><text x="592" y="153" font-size="10.5" fill="#166534" text-anchor="middle" transform="rotate(-90 592 153)">E (units)</text></svg>' },
    { kind: 'callout', tone: 'exam', title: 'A fast exam-style check', text: 'Given any proposed indifference map, run three questions in order: do any two curves cross (transitivity)? does any curve have thickness (monotonicity)? does any segment rise to the right (monotonicity)? A map passing all three is geometrically legal. Convexity, remember, is a further assumption and forms no part of this test.' },
    { kind: 'heading', text: 'Special Shapes: Substitutes, Complements and Bads' },
    { kind: 'para', text: 'The bowed curve of the running example is the generic case, but the axioms permit — and every examination expects — three named degenerate shapes. Each collapses the geometry in a characteristic way, and each is pinned to a utility function you should recognise on sight.' },
    { kind: 'para', text: '**Perfect substitutes.** Two goods are perfect substitutes when the consumer cares only about their total, one unit of either serving exactly as well as the other. Two brands of plain salt, sold gram for gram, are the canonical example. With $U = E + F$, the level-$u$ curve is the straight line $E = u - F$: a family of parallel straight lines of slope $-1$, drawn in panel (a) of the figure below. The MRS is the constant 1 everywhere — there is no diminishing MRS and no kink, because one gram of brand-X salt swaps gram-for-gram against brand-Y salt no matter how much of each already sits in the pantry. Linearity is the entire content of the definition.' },
    { kind: 'para', text: '**Perfect complements.** At the opposite extreme sit goods used only in fixed proportion — left shoes (E) and right shoes (F). A utility function that captures this is $U = \\text{min}(E, F)$: the number of complete pairs. The level-$c$ curve is L-shaped, kinked at $(c, c)$ on the 45-degree line, as panel (b) shows: a vertical arm where surplus left shoes pile up worthless beside $c$ right shoes, and a horizontal arm where surplus right shoes pile up worthless beside $c$ left shoes. On the vertical arm the consumer would surrender her entire surplus of left shoes for one further right shoe — the MRS is effectively infinite. On the horizontal arm one more right shoe adds nothing — the MRS is 0. At the kink the slope is simply undefined.' },
    { kind: 'example', title: 'A consumer with $U = \\text{min}(E, F)$ holds four left shoes and six right shoes — the bundle $(F, E) = (6, 4)$. Find her utility, the MRS at her bundle, and what she would give up for one more left shoe.', steps: ['Take stock: $U = \\text{min}(4, 6) = 4$ pairs — only pairs count, and her two extra right shoes are surplus.', 'So the bundle sits on the horizontal arm of the level-4 curve: one more right shoe is worth nothing, and the MRS of E for F there is 0.', 'Now grant one more left shoe, moving her to $(6, 5)$: utility becomes $\\text{min}(5, 6) = 5$, strictly higher — so a left shoe is worth real sacrifice.', 'Check how much: shedding right shoes down to $(4, 5)$ keeps $\\text{min}(5, 4) = 4$, her original level — she can give up both surplus right shoes as the price of one left shoe and stay exactly as well off.', 'Hence she would surrender up to 2 right shoes for a single left shoe, even though the MRS at her original bundle is 0 — it is F that was in surplus, and the trade has now used the surplus up.'], answer: 'U = 4 pairs; the MRS of E for F is 0 at her bundle (F is surplus); she would give up both surplus right shoes — at most 2 — for one more left shoe and stay at 4 pairs.' },
    { kind: 'para', text: '**A good and a bad.** Nothing in the machinery requires both objects of choice to be desirable. If F is a bad — noise, garbage, risk — the consumer must be compensated in E for tolerating more of it, so indifference curves slope upward, as in panel (c). The better direction flips with it: when F is a bad, utility grows due north, not northeast. Between the two cases sits the **neutral good**: an F that neither helps nor harms, so that utility depends on E alone and the level curves are horizontal lines — the dashed line in the panel — any amount of F served at constant E leaving the consumer exactly as well off. Monotonicity was always an assumption about goods, not a law of geometry; the picture simply records which case we are in.' },
    { kind: 'figure', caption: 'Special shapes. Panel (a), perfect substitutes — two salt brands with U = E + F: parallel straight lines of slope −1, and the MRS constant at 1 gram per gram. Panel (b), perfect complements — left and right shoes with U = min(E, F): L-shaped curves kinked on the 45-degree line; the MRS is infinite on the vertical arm, zero on the horizontal arm, undefined at the kink. Panel (c), a good versus a bad — U = E − F: the curves slope upward because more of the bad F must be paid for in E, and the dashed horizontal line shows a neutral F, along which only the height E matters.', svg: '<svg viewBox="0 0 810 300" width="100%" style="height:auto" role="img" aria-label="Three panels of special indifference-curve shapes: perfect substitutes as parallel straight lines for two salt brands, perfect complements as L-shaped curves for left and right shoes, and a good versus a bad as upward-sloping lines with a dashed horizontal line for a neutral good"><rect x="0" y="0" width="810" height="300" fill="#ffffff"/><defs><marker id="axB" markerWidth="9" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#16a34a"/></marker><marker id="acB" markerWidth="9" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#ea580c"/></marker></defs><text x="155" y="36" font-size="12.5" font-weight="bold" fill="#166534" text-anchor="middle">Perfect substitutes</text><text x="155" y="52" font-size="10.5" fill="#0f766e" text-anchor="middle">two salt brands: U = E + F</text><line x1="60" y1="250" x2="245" y2="250" stroke="#16a34a" stroke-width="2" marker-end="url(#axB)"/><line x1="60" y1="250" x2="60" y2="74" stroke="#16a34a" stroke-width="2" marker-end="url(#axB)"/><line x1="60" y1="170" x2="140" y2="250" stroke="#65a30d" stroke-width="2.2"/><line x1="60" y1="130" x2="180" y2="250" stroke="#16a34a" stroke-width="2.2"/><line x1="60" y1="90" x2="220" y2="250" stroke="#0f766e" stroke-width="2.2"/><text x="66" y="163" font-size="11" font-weight="bold" fill="#65a30d">U₁</text><text x="66" y="123" font-size="11" font-weight="bold" fill="#16a34a">U₂</text><text x="66" y="83" font-size="11" font-weight="bold" fill="#0f766e">U₃</text><text x="222" y="222" font-size="10.5" font-weight="bold" fill="#ea580c" text-anchor="middle">MRS = 1</text><text x="155" y="268" font-size="10.5" fill="#166534" text-anchor="middle">F: brand-Y salt (g)</text><text x="26" y="160" font-size="10.5" fill="#166534" text-anchor="middle" transform="rotate(-90 26 160)">E: brand-X salt (g)</text><text x="435" y="36" font-size="12.5" font-weight="bold" fill="#166534" text-anchor="middle">Perfect complements</text><text x="435" y="52" font-size="10.5" fill="#0f766e" text-anchor="middle">left and right shoes: U = min(E, F)</text><line x1="340" y1="250" x2="525" y2="250" stroke="#16a34a" stroke-width="2" marker-end="url(#axB)"/><line x1="340" y1="250" x2="340" y2="74" stroke="#16a34a" stroke-width="2" marker-end="url(#axB)"/><line x1="340" y1="250" x2="430" y2="160" stroke="#5eead4" stroke-width="1.5" stroke-dasharray="6 4"/><text x="436" y="156" font-size="10.5" fill="#0f766e">45°</text><path d="M 360 150 L 360 230 L 440 230" fill="none" stroke="#65a30d" stroke-width="2.2"/><path d="M 380 130 L 380 210 L 460 210" fill="none" stroke="#16a34a" stroke-width="2.2"/><path d="M 400 110 L 400 190 L 480 190" fill="none" stroke="#0f766e" stroke-width="2.2"/><g fill="#ea580c" stroke="#ffffff" stroke-width="1.2"><circle cx="360" cy="230" r="3.2"/><circle cx="380" cy="210" r="3.2"/><circle cx="400" cy="190" r="3.2"/></g><text x="446" y="234" font-size="11" font-weight="bold" fill="#65a30d">U₁</text><text x="466" y="214" font-size="11" font-weight="bold" fill="#16a34a">U₂</text><text x="486" y="194" font-size="11" font-weight="bold" fill="#0f766e">U₃</text><text x="400" y="102" font-size="10.5" font-weight="bold" fill="#ea580c" text-anchor="middle">MRS = ∞</text><text x="400" y="244" font-size="10.5" font-weight="bold" fill="#ea580c" text-anchor="middle">MRS = 0</text><text x="435" y="268" font-size="10.5" fill="#166534" text-anchor="middle">F: right shoes</text><text x="306" y="160" font-size="10.5" fill="#166534" text-anchor="middle" transform="rotate(-90 306 160)">E: left shoes</text><text x="710" y="36" font-size="12.5" font-weight="bold" fill="#166534" text-anchor="middle">A good and a bad</text><text x="710" y="52" font-size="10.5" fill="#0f766e" text-anchor="middle">F is a bad: U = E − F</text><line x1="620" y1="250" x2="795" y2="250" stroke="#16a34a" stroke-width="2" marker-end="url(#axB)"/><line x1="620" y1="250" x2="620" y2="74" stroke="#16a34a" stroke-width="2" marker-end="url(#axB)"/><line x1="620" y1="230" x2="740" y2="110" stroke="#65a30d" stroke-width="2.2"/><line x1="620" y1="210" x2="740" y2="90" stroke="#16a34a" stroke-width="2.2"/><line x1="700" y1="120" x2="700" y2="80" stroke="#ea580c" stroke-width="2.2" marker-end="url(#acB)"/><text x="692" y="96" font-size="11" font-weight="bold" fill="#ea580c" text-anchor="end">better</text><line x1="620" y1="190" x2="800" y2="190" stroke="#0f766e" stroke-width="1.7" stroke-dasharray="6 4"/><text x="710" y="204" font-size="10.5" fill="#0f766e" text-anchor="middle">F neutral — same E</text><text x="746" y="114" font-size="11" font-weight="bold" fill="#65a30d">U₁</text><text x="746" y="94" font-size="11" font-weight="bold" fill="#16a34a">U₂</text><text x="710" y="268" font-size="10.5" fill="#166534" text-anchor="middle">F (units)</text><text x="586" y="160" font-size="10.5" fill="#166534" text-anchor="middle" transform="rotate(-90 586 160)">E: the good</text></svg>' },
    { kind: 'callout', tone: 'historical', title: 'From Edgeworth to Hicks and Allen', text: 'Francis Ysidro Edgeworth drew the first indifference curves in Mathematical Psychics (1881), but the device remained a curiosity until Vilfredo Pareto showed that ordinal comparisons suffice. John Hicks and R. G. D. Allen, in their 1934 reconsideration of value theory, then rebuilt demand analysis on indifference curves. The famous casualty was "diminishing marginal utility" — an unobservable feeling — replaced by the observable diminishing MRS, a rate of trade.' },
    { kind: 'formula', name: 'Perfect substitutes', latex: 'U = aE + bF', note: 'Straight-line indifference curves; the MRS is the constant $b/a$ (for $U = E + 2F$ it is 2).' },
    { kind: 'formula', name: 'Perfect complements', latex: 'U = \\text{min}(E, F)', note: 'L-shaped indifference curves kinked on the 45-degree line; MRS infinite on the vertical arm, zero on the horizontal arm.' },
    { kind: 'table', caption: 'A field guide to indifference-curve shapes', head: ['Preferences', 'Utility example', 'Curve shape', 'MRS behaviour'], rows: [['Standard (convex)', 'U = E × F', 'bowed toward the origin', 'diminishing'], ['Perfect substitutes', 'U = E + F', 'parallel straight lines', 'constant (1 here)'], ['Perfect complements', 'U = min(E, F)', 'L-shaped, kinked on the 45° line', 'infinite on the vertical arm, zero on the horizontal arm'], ['F a bad, E a good', 'U = E − F', 'upward-sloping lines', 'more E needed per extra F (compensation)']] },
    { kind: 'terms', items: [
      { term: 'Perfect substitutes', def: 'Goods valued only through their total, giving straight-line indifference curves and a constant MRS, as with two brands of salt.' },
      { term: 'Perfect complements', def: 'Goods consumed in fixed proportion, giving L-shaped indifference curves kinked on the 45-degree line, as with left and right shoes.' },
      { term: 'Neutral good', def: 'A good whose quantity leaves utility unchanged, so indifference curves are lines parallel to the axis of the neutral good.' },
      { term: 'Bad', def: 'An object of choice the consumer wants less of; more of it must be compensated by more of a true good, so indifference curves slope upward.' },
    ] },
    { kind: 'quiz', title: 'Check Your Understanding', items: [
      { q: 'An indifference curve is best described as:', options: ['every bundle the consumer can afford', 'the set of all bundles yielding the same utility level', 'the set of bundles strictly preferred to a given bundle', 'the locus along which marginal utilities are equal'], answer: 1, explain: 'The curve is a level set of utility — all bundles that tie. Affordability is the budget line\'s job, not the indifference curve\'s; strictly preferred bundles form a whole region above a curve, not the curve; and nothing forces marginal utilities to be equal anywhere on a level set.' },
      { q: 'Moving between two bundles on one indifference curve, a consumer gives up 3 units of E and gains 1 unit of F. The MRS of F for E on this arc is:', options: ['1/3', '3', '−3', '0'], answer: 1, explain: 'The MRS is the magnitude of E surrendered per unit of F gained: 3/1 = 3. The value −3 is the slope, the negative of the MRS; 1/3 inverts the trade; 0 would mean extra F is worthless, which is not the case here.' },
      { q: 'Two indifference curves of the same consumer cross at a bundle. Which axiom is directly contradicted?', options: ['Completeness', 'Transitivity', 'Monotonicity', 'Convexity'], answer: 1, explain: 'The crossing makes P indifferent to X and X indifferent to Q, so transitivity forces P indifferent to Q — impossible once monotonicity is applied, since P has more of both goods. Completeness is untouched (all comparisons still exist); convexity is an assumption, not an axiom, and plays no part.' },
      { q: 'As F accumulates along a convex indifference curve, the consumer surrenders less E per additional F. The standard intuition is that:', options: ['total utility must be held constant, so the trades must shrink', 'the remaining E becomes relatively scarcer and is guarded more dearly', 'the marginal utility of F rises as F accumulates', 'the prices of E and F change along the curve'], answer: 1, explain: 'Willingness to trade follows relative abundance: once E is scarce and F plentiful, another unit of F is worth little E. Utility constancy defines the curve but does not explain shrinking trades; and no prices appear anywhere on an indifference map — prices belong to the budget line.' },
      { q: 'A consumer regards two brands of salt as perfect substitutes. Along any one indifference curve, the MRS is:', options: ['diminishing', 'constant', 'zero', 'infinite'], answer: 1, explain: 'Perfect substitutes give straight-line indifference curves, so the slope — and with it the MRS — never changes. Diminishing MRS belongs to the standard convex case; zero and infinite MRS occur on the two arms of the perfect-complements L.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L2', questions: [
        { q: 'The bundles $(F, E) = (2, 9)$, $(3, 6)$, $(4, 4.5)$ and $(5, 3.6)$ all lie on one indifference curve. Compute the arc MRS between successive bundles and state the pattern.', solution: ['Take the first move: F rises by 1 (from 2 to 3) while E falls by 3 (from 9 to 6), so the consumer gives up 3 units of E for 1 unit of F.', 'Now the second move: E falls by $6 - 4.5 = 1.5$ for one more F, an MRS of 1.5.', 'So the third move: E falls by $4.5 - 3.6 = 0.9$ for one more F, an MRS of 0.9.', 'Hence the arc MRS runs 3, then 1.5, then 0.9 — it diminishes at every step, the signature of convex preferences.'], answer: 'Arc MRS = 3, 1.5 and 0.9 across the three moves: diminishing throughout.' },
        { q: 'For a consumer with $U = E + 2F$, find the MRS, describe the indifference map, and name the kind of goods these are.', solution: ['Take two bundles on one level, say level 8: $(F, E) = (1, 6)$ and $(2, 4)$ — check: $6 + 2 \\times 1 = 8$ and $4 + 2 \\times 2 = 8$.', 'So the arc MRS between them is $(6 - 4)/(2 - 1) = 2$ units of E per unit of F.', 'Check generally: $MU_E = 1$ and $MU_F = 2$, so $\\text{MRS} = MU_F/MU_E = 2$ at every bundle — constant, never diminishing.', 'Hence every indifference curve is a straight line of slope $-2$, the map is a family of parallel lines, and the goods are perfect substitutes: one unit of F always replaces two units of E.'], answer: 'MRS = 2 everywhere; straight, parallel indifference curves of slope −2; perfect substitutes.', figures: [{ caption: 'The map of U = E + 2F: three parallel straight lines of slope −2; the MRS equals 2 at every point, so the goods are perfect substitutes.', svg: '<svg viewBox="0 0 300 170" width="100%" style="height:auto" role="img" aria-label="The indifference map of U equals E plus 2F: three parallel straight lines of slope magnitude 2, so the marginal rate of substitution equals 2 at every point"><rect x="0" y="0" width="300" height="170" fill="#ffffff"/><defs><marker id="axD" markerWidth="9" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#16a34a"/></marker></defs><line x1="40" y1="140" x2="278" y2="140" stroke="#16a34a" stroke-width="2" marker-end="url(#axD)"/><line x1="40" y1="140" x2="40" y2="26" stroke="#16a34a" stroke-width="2" marker-end="url(#axD)"/><line x1="40" y1="28" x2="100" y2="140" stroke="#65a30d" stroke-width="2"/><line x1="70" y1="28" x2="130" y2="140" stroke="#16a34a" stroke-width="2"/><line x1="100" y1="28" x2="160" y2="140" stroke="#0f766e" stroke-width="2"/><text x="46" y="24" font-size="10.5" font-weight="bold" fill="#65a30d">U = 4</text><text x="82" y="24" font-size="10.5" font-weight="bold" fill="#16a34a">U = 6</text><text x="118" y="24" font-size="10.5" font-weight="bold" fill="#0f766e">U = 8</text><text x="212" y="80" font-size="10.5" font-weight="bold" fill="#ea580c">MRS = 2</text><text x="160" y="158" font-size="10.5" fill="#166534" text-anchor="middle">F (units)</text><text x="24" y="90" font-size="10.5" fill="#166534" text-anchor="middle" transform="rotate(-90 24 90)">E (units)</text></svg>' }] },
        { q: 'A classmate draws a map in which two indifference curves cross and defends it: "each curve is downward-sloping and convex, so each one is a legal curve." Where is the error?', solution: ['Take the crossing bundle X, a bundle P on the upper curve, and a bundle Q on the lower curve with P to the northeast of Q — such a pair always exists near a crossing.', 'Now chain: P is indifferent to X (same curve) and X is indifferent to Q (same curve), so transitivity forces P to be indifferent to Q.', 'But P has more of both goods than Q, so monotonicity — more is better — requires P to be strictly preferred to Q: a contradiction.', 'Hence the legality of each curve separately does not save the pair: transitivity links curves to one another, so it is the map as a whole, not any single curve, that must obey the axioms.'], answer: 'Each curve alone is legal; together they break transitivity — the axioms govern the whole map, not one curve at a time.' },
      ] },
      { level: 'L4', questions: [
        { q: 'For $U = \\text{min}(E, F)$, with left shoes as E and right shoes as F, a consumer holds the bundle $(F, E) = (3, 6)$ — three right shoes, six left. Find her utility, the kink of her indifference curve, the most E she would give up for one more F, and the MRS at her bundle.', solution: ['Take stock: $U = \\text{min}(6, 3) = 3$ pairs — the three right shoes are the bottleneck, and three left shoes are surplus.', 'So her curve is the level-3 L: a vertical arm at $F = 3$ for $E \\ge 3$, and a horizontal arm at $E = 3$, kinked at $(F, E) = (3, 3)$ on the 45-degree line.', 'Now offer one more right shoe: $(4, 6)$ gives $\\text{min}(6, 4) = 4$, a higher level — so she would pay for it.', 'Check the most she pays: shedding left shoes down to $(4, 3)$ keeps $\\text{min}(3, 4) = 3$, her original level — she gives up all 3 surplus left shoes for one more right shoe and stays indifferent.', 'Hence the MRS at her bundle is infinite: she sits on the vertical arm, where surplus E is surrendered freely, so any amount of it goes for a single further F.'], answer: 'U = 3 pairs; the kink sits at (F, E) = (3, 3); she would give up all 3 surplus left shoes for one more right shoe; the MRS at the bundle is infinite (vertical arm).' },
        { q: 'Exam-style. State, with the axiom or assumption invoked, whether each of the following could be an indifference curve of a single consumer: (a) a circle; (b) a straight line sloping up to the right; (c) a rectangular hyperbola $E = 18/F$; (d) a curve bowed away from the origin with a rising MRS.', solution: ['Take (a): a circle has a northeast arc along which both goods increase while utility is meant to be constant — monotonicity is broken; impossible.', 'Take (b): climbing an upward-sloping line gains both goods at once — monotonicity again; impossible.', 'Take (c): the hyperbola falls throughout and bows toward the origin — it is precisely a level curve of $U = E \\times F$; possible.', 'Take (d): a curve bent away from the origin has a rising MRS — it violates convexity, but convexity is an assumption, not an axiom, so such a consumer is unusual, not irrational; possible.', 'Hence only (a) and (b) are impossible, and each fails through monotonicity — more is better.'], answer: '(a) impossible — monotonicity; (b) impossible — monotonicity; (c) possible; (d) possible, though non-convex.' },
        { q: 'For $U = E \\times F$, compute the MRS at $(F, E) = (2, 5)$ and at $(F, E) = (5, 2)$, verify that the two bundles share a level, and interpret the two numbers.', solution: ['Check the level: $5 \\times 2 = 10$ and $2 \\times 5 = 10$ — both bundles lie on the level-10 curve.', 'Split the marginal utilities: $MU_E = F$ and $MU_F = E$, so $\\text{MRS} = MU_F/MU_E = E/F$.', 'Now evaluate: at $(2, 5)$ the MRS is $5/2 = 2.5$; at $(5, 2)$ it is $2/5 = 0.4$.', 'So as F accumulates from 2 to 5 along the level-10 curve, the MRS collapses from 2.5 to 0.4: at the first bundle she is E-rich and parts with E freely, at the second she is F-rich and E-poor and parts with E only grudgingly.', 'Hence the pair of readings exhibits diminishing MRS along a single indifference curve.'], answer: 'MRS = 2.5 at (2, 5) and 0.4 at (5, 2), both on the level-10 curve: diminishing MRS.' },
      ] },
    ] },
  ],
}

const lesson4: Lesson = {
  id: 'micro-the-budget-line',
  number: '1.4',
  title: 'The Budget Line',
  concepts: [
    'budget constraint',
    'affordable set',
    'budget line',
    'budget line intercepts',
    'parallel income shift',
    'price pivot',
    'market rate of exchange',
    'slope versus MRS',
  ],
  objectives: [
    'Write the budget constraint for given income and prices, and identify the affordable set, its boundary and the budget line',
    'Compute both intercepts and the slope of a budget line from income and price data',
    'Classify any bundle as inside, on or outside the line by comparing its cost with income',
    'Predict and draw the parallel shift caused by an income change and the pivot caused by a single price change',
    'Contrast the budget slope with the marginal rate of substitution and state the tangency condition chapter 2 will solve',
  ],
  prerequisites: ['micro-the-axioms-read'],
  blocks: [
    { kind: 'para', text: "Lessons 1.1 through 1.3 built the wanting side of the consumer's story. The axioms of preference said what it means to like one bundle more than another; ordinal utility attached numbers that rank bundles; indifference geometry drew those rankings as a map of curves and measured each curve's willingness to trade by its marginal rate of substitution. Not one word of that machinery mentioned money. Wanting, however, is not getting: the consumer must also be able to pay." },
    { kind: 'para', text: "This lesson installs the second blade of the scissors. A consumer arrives at the market with a money income $M$ and faces fixed prices $P_F$ and $P_E$ for the two goods. Income and prices collapse into a single object, the budget line, which separates the affordable bundles from the unaffordable ones. By the end of the lesson you will compute the line from any income-and-price data, move it correctly when income or a price changes, and state precisely how its slope will meet the marginal rate of substitution in chapter 2." },
    { kind: 'heading', text: 'The Budget Constraint Defined' },
    { kind: 'para', text: "Fix the setting. The consumer buys two goods, $F$ and $E$, measured in units per week, and has a money income of $M$ rupees for the week. Prices are quoted by the market: $P_F$ rupees per unit of $F$ and $P_E$ rupees per unit of $E$. Our consumer is a price-taker, too small a buyer to bargain any price down, so the three numbers $M$, $P_F$ and $P_E$ are parameters of the problem — given data, not choices. Saving and borrowing are set aside until chapter 2 relaxes them." },
    { kind: 'callout', tone: 'definition', title: 'Budget Constraint, Affordable Set, Budget Line', text: "A bundle $(F, E)$ is said to be **affordable** if its total cost at the going prices does not exceed money income. Thus, $P_F F + P_E E \\le M$. The collection of all affordable bundles is the **affordable set** (or budget set); the subset on which income is spent exactly, $P_F F + P_E E = M$, is the **budget line** — the boundary of the affordable set." },
    { kind: 'para', text: "The three pieces of the definition do different jobs. The weak inequality describes a whole region of the plane; the equation describes only its edge; the word boundary warns that the line is not the affordable set but its frontier. The class-11/12 register often calls the same object the price line or the consumption possibility line — three names, one picture." },
    {
      kind: 'terms',
      items: [
        { term: 'Budget constraint', def: 'The requirement that total spending on the two goods not exceed money income, $P_F F + P_E E \\le M$; the summary of what the consumer can afford.' },
        { term: 'Affordable set', def: 'All bundles $(F, E)$ satisfying the budget constraint; geometrically the triangle bounded by the two axes and the budget line.' },
        { term: 'Budget line', def: 'The boundary of the affordable set on which income is exactly spent, $P_F F + P_E E = M$; also called the price line or the consumption possibility line.' },
        { term: 'Price-taker', def: 'A buyer whose purchases are too small to affect market prices, so that prices enter the problem as fixed parameters.' },
      ],
    },
    { kind: 'para', text: "For example, carry these numbers through the whole lesson: income $M = ₹1{,}000$ per week, prices $P_F = ₹100$ and $P_E = ₹50$." },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        "The bundle $(2, 10)$ costs $100 \\times 2 + 50 \\times 10 = ₹700$, and $700 \\le 1{,}000$: affordable, with ₹300 to spare.",
        "The bundle $(8, 4)$ costs $800 + 200 = ₹1{,}000$, exactly the income: affordable, and on the line.",
        "The bundle $(10, 4)$ costs $1{,}000 + 200 = ₹1{,}200 > ₹1{,}000$: beyond the line, and no intensity of wanting makes it buyable.",
      ],
    },
    { kind: 'equation', latex: 'P_F F + P_E E \\le M', note: 'money income $M$ per period; fixed prices $P_F$ and $P_E$; the budget line is the case of equality.' },
    { kind: 'heading', text: 'Intercepts, Slope and the Affordable Set' },
    { kind: 'para', text: "To draw the affordable set we need three numbers: where its frontier cuts the F-axis, where it cuts the E-axis, and how steep it is in between. All three fall out of the spending equation in one algebra move, done below. Memorise the results as a unit — every budget line you will ever meet, in exercises, in UGC NET papers and in chapter 2's demand derivations, is assembled from exactly these three pieces." },
    {
      kind: 'derivation',
      title: 'Intercepts and Slope of the Budget Line',
      statement: 'From exact spending $P_F F + P_E E = M$, derive where the budget line cuts each axis and its slope.',
      steps: [
        { label: 'Solve for E', formula: 'P_E E = M - P_F F', explanation: 'Isolate the spending on good E so the line can be written in slope-intercept form.' },
        { label: 'Divide by PE', formula: 'E = \\frac{M}{P_E} - \\frac{P_F}{P_E} F', explanation: 'The constant term is the E-intercept and the coefficient of $F$ is the slope.' },
        { label: 'Set F equal to zero', formula: 'E = \\frac{M}{P_E}', explanation: 'Spending all income on E gives the most E the income can buy: the E-intercept.' },
        { label: 'Set E equal to zero', formula: 'F = \\frac{M}{P_F}', explanation: 'Spending all income on F gives the most F the income can buy: the F-intercept.' },
      ],
      result: 'The line runs from $\\frac{M}{P_F}$ on the F-axis to $\\frac{M}{P_E}$ on the E-axis, with slope $-\\frac{P_F}{P_E}$.',
    },
    { kind: 'para', text: "Now run the recipe on our numbers and then read the figure below. With $M = ₹1{,}000$, $P_F = ₹100$ and $P_E = ₹50$ the line joins an F-intercept of 10 to an E-intercept of 20 and falls with slope $-2$. The shaded triangle is the affordable set; the orange slope triangle shows the exchange rate the line embodies — a run of 2 units of F always costs a rise of 4 units of E." },
    {
      kind: 'example',
      title: 'Draw the budget line for income ₹1,000 and prices ₹100 and ₹50: find both intercepts and the slope.',
      steps: [
        'Setup: the constraint is $100F + 50E \\le 1{,}000$, and the line is its boundary $100F + 50E = 1{,}000$.',
        'Set $E = 0$: $100F = 1{,}000$, so $F = 10$ — ten units of F exhaust the income.',
        'Set $F = 0$: $50E = 1{,}000$, so $E = 20$ — twenty units of E exhaust it.',
        'So the slope is $-\\frac{P_F}{P_E} = -\\frac{100}{50} = -2$: each extra unit of F costs 2 units of E.',
        'Hence the line joins $(10, 0)$ to $(0, 20)$ with slope $-2$.',
      ],
      answer: 'Intercepts 10 and 20; slope $-2$.',
    },
    {
      kind: 'figure',
      caption: 'The budget line for income ₹1,000 with prices ₹100 and ₹50: it runs from the F-intercept M/PF = 10 to the E-intercept M/PE = 20 with slope −PF/PE = −2. The shaded triangle is the affordable set, and the slope triangle shows that a run of 2 F always costs a rise of 4 E. Notice both intercepts land on gridlines — income divided by a price is a quantity.',
      svg: '<svg viewBox="0 0 640 420" width="100%" role="img" aria-label="Budget line diagram for income ₹1,000 and prices ₹100 and ₹50, showing intercepts 10 and 20, slope −2 and the shaded affordable set"><polygon points="85,355 525,355 85,95" fill="#fef3c7" fill-opacity="0.55"/><g stroke="#5eead4" stroke-width="1.2"><line x1="173" y1="355" x2="173" y2="84"/><line x1="261" y1="355" x2="261" y2="84"/><line x1="349" y1="355" x2="349" y2="84"/><line x1="437" y1="355" x2="437" y2="84"/><line x1="525" y1="355" x2="525" y2="84"/><line x1="85" y1="290" x2="590" y2="290"/><line x1="85" y1="225" x2="590" y2="225"/><line x1="85" y1="160" x2="590" y2="160"/><line x1="85" y1="95" x2="590" y2="95"/></g><g stroke="#1c1917" stroke-width="1.8"><line x1="85" y1="355" x2="600" y2="355"/><line x1="85" y1="355" x2="85" y2="70"/></g><polygon points="600,355 591,351 591,359" fill="#1c1917"/><polygon points="85,70 81,79 89,79" fill="#1c1917"/><g stroke="#1c1917" stroke-width="1.2"><line x1="173" y1="355" x2="173" y2="360"/><line x1="261" y1="355" x2="261" y2="360"/><line x1="349" y1="355" x2="349" y2="360"/><line x1="437" y1="355" x2="437" y2="360"/><line x1="525" y1="355" x2="525" y2="360"/><line x1="85" y1="290" x2="80" y2="290"/><line x1="85" y1="225" x2="80" y2="225"/><line x1="85" y1="160" x2="80" y2="160"/><line x1="85" y1="95" x2="80" y2="95"/></g><g font-size="11" fill="#1c1917" text-anchor="middle"><text x="173" y="374">2</text><text x="261" y="374">4</text><text x="349" y="374">6</text><text x="437" y="374">8</text><text x="525" y="374">10</text></g><g font-size="11" fill="#1c1917" text-anchor="end"><text x="79" y="99">20</text><text x="79" y="164">15</text><text x="79" y="229">10</text><text x="79" y="294">5</text><text x="79" y="374">0</text></g><text x="330" y="401" font-size="11.5" fill="#1c1917" text-anchor="middle">F (units per week)</text><text x="85" y="58" font-size="11.5" fill="#1c1917" text-anchor="middle">E (units per week)</text><text x="595" y="60" font-size="11.5" fill="#0f766e" font-weight="600" text-anchor="end">M = ₹1,000 · PF = ₹100 · PE = ₹50</text><line x1="525" y1="355" x2="85" y2="95" stroke="#16a34a" stroke-width="3"/><circle cx="525" cy="355" r="4" fill="#166534"/><circle cx="85" cy="95" r="4" fill="#166534"/><text x="95" y="88" font-size="11" fill="#166534">M/PE = 20</text><text x="525" y="392" font-size="11" fill="#166534" text-anchor="middle">M/PF = 10</text><g stroke="#ea580c" stroke-width="1.6" stroke-dasharray="5,4" fill="none"><line x1="261" y1="199" x2="349" y2="199"/><line x1="349" y1="199" x2="349" y2="251"/></g><rect x="341" y="199" width="8" height="8" fill="none" stroke="#ea580c" stroke-width="1.2"/><circle cx="261" cy="199" r="3.5" fill="#ea580c"/><circle cx="349" cy="251" r="3.5" fill="#ea580c"/><text x="305" y="190" font-size="11" fill="#ea580c" text-anchor="middle">run = +2 F</text><text x="343" y="264" font-size="11" fill="#ea580c" text-anchor="end">rise = −4 E</text><rect x="365" y="296" width="110" height="17" fill="#ffffff" stroke="#16a34a" stroke-width="1.2"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="420" y="308.5" font-size="11" fill="#166534" text-anchor="middle">slope = −PF/PE = −2</text><text x="105" y="312" font-size="11.5" fill="#166534" font-weight="600">affordable set</text><text x="105" y="330" font-size="11" fill="#166534">100F + 50E ≤ ₹1,000</text></svg>',
    },
    { kind: 'para', text: "The affordable set's arithmetic deserves one slow pass, because every exam question on it is a variation of a single check: compute the bundle's cost, compare with income, classify. The table below walks three bundles through that check — one inside the line, one on it, one outside it — using the same income and prices as the figure." },
    {
      kind: 'table',
      caption: 'Three bundles against the ₹1,000 budget line',
      head: ['Bundle (F, E)', 'Cost = 100F + 50E', 'Versus M = ₹1,000', 'Classification'],
      rows: [
        ['(4, 8)', '₹400 + ₹400 = ₹800', '₹800 < ₹1,000', 'Inside — ₹200 unspent'],
        ['(6, 8)', '₹600 + ₹400 = ₹1,000', 'exactly ₹1,000', 'On the line'],
        ['(8, 10)', '₹800 + ₹500 = ₹1,300', '₹1,300 > ₹1,000', 'Outside — short ₹300'],
      ],
    },
    { kind: 'para', text: "Read the geometry off the table. The inside bundle sits in the interior of the triangle, where income is not fully spent — possible, but never final once chapter 2 adds rational choice, because the unspent ₹200 could always buy more of something. The on-line bundle spends exactly ₹1,000 and lies on the frontier. The outside bundle lies beyond the frontier, in the region the income cannot reach at these prices. Notice that classification needed only arithmetic, cost against income: no preferences were involved, which is exactly the point of this lesson." },
    { kind: 'heading', text: 'What Moves the Line: Shifts and Pivots' },
    { kind: 'para', text: "Income and prices enter the line in structurally different ways, and the difference is worth internalising now because chapter 2 exploits it twice. Income appears in the intercepts but never in the slope, while a price appears in one intercept and, through the price ratio, in the slope. So an income change moves the line without turning it, and a single price change turns the line around a fixed point. The two examples below compute both movements on our numbers." },
    {
      kind: 'example',
      title: 'Income rises to ₹1,200 with prices unchanged at ₹100 and ₹50. Where does the line go?',
      steps: [
        'New F-intercept: $\\frac{1{,}200}{100} = 12$, against the old 10.',
        'New E-intercept: $\\frac{1{,}200}{50} = 24$, against the old 20.',
        'Take the slope: still $-\\frac{100}{50} = -2$, since no price moved.',
        'So both intercepts stretch by the factor $\\frac{1{,}200}{1{,}000} = 1.2$, in the same proportion.',
        'Hence a parallel outward shift: same slope, bigger reach.',
      ],
      answer: 'Intercepts 12 and 24 with slope still $-2$: a parallel outward shift.',
    },
    {
      kind: 'example',
      title: 'Instead let the price of F fall to ₹80, with income ₹1,000 and the price of E at ₹50. Where does the line go?',
      steps: [
        'New F-intercept: $\\frac{1{,}000}{80} = 12.5$, against the old 10 — cheaper F stretches the reach along the F-axis.',
        'Take the E-intercept: $\\frac{1{,}000}{50} = 20$, unchanged, because neither $M$ nor $P_E$ moved.',
        'So the new slope is $-\\frac{80}{50} = -1.6$, flatter than the old $-2$.',
        'The E-intercept is anchored, so the line swings outward around $(0, 20)$.',
        'Hence a pivot: each unit of F now costs only 1.6 units of E at the margin.',
      ],
      answer: 'F-intercept 12.5, E-intercept fixed at 20, slope −1.6: a pivot around the E-intercept.',
    },
    { kind: 'para', text: "Both movements are drawn in the two-panel figure below. Panel A shows the parallel shift: every intercept stretches in the same proportion while the slope stays at $-2$, because no price moved. Panel B shows the pivot: the E-intercept stays anchored at 20 since neither $P_E$ nor $M$ changed, and the line swings outward around that anchor as F becomes cheaper relative to E." },
    {
      kind: 'figure',
      caption: 'Two movements of the budget line. Panel A: income rises from ₹1,000 to ₹1,200 with prices fixed, so the line shifts out parallel — intercepts stretch from (10, 20) to (12, 24) with the slope still −2. Panel B: the price of F falls from ₹100 to ₹80 with income and the price of E fixed, so the line pivots out around the unchanged E-intercept 20, the F-intercept moving to 12.5 and the slope flattening from −2 to −1.6.',
      svg: '<svg viewBox="0 0 760 360" width="100%" role="img" aria-label="Two panels: an income rise shifts the budget line out parallel; a fall in the price of F pivots the line around the unchanged E-intercept"><text x="207" y="44" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">A · Income rises: a parallel shift</text><text x="207" y="64" text-anchor="middle" font-size="10.5" fill="#166534">slope stays −2 · intercepts (10, 20) → (12, 24)</text><text x="70" y="80" text-anchor="middle" font-size="11" fill="#1c1917">E (units/wk)</text><g stroke="#5eead4" stroke-width="1.2"><line x1="170" y1="300" x2="170" y2="88"/><line x1="270" y1="300" x2="270" y2="88"/></g><g stroke="#1c1917" stroke-width="1.8"><line x1="70" y1="300" x2="345" y2="300"/><line x1="70" y1="300" x2="70" y2="84"/></g><polygon points="345,300 337,296 337,304" fill="#1c1917"/><polygon points="70,84 66,92 74,92" fill="#1c1917"/><line x1="270" y1="300" x2="70" y2="140" stroke="#16a34a" stroke-width="2.6"/><line x1="310" y1="300" x2="70" y2="108" stroke="#ea580c" stroke-width="2.6"/><circle cx="270" cy="300" r="3.5" fill="#16a34a"/><circle cx="70" cy="140" r="3.5" fill="#16a34a"/><circle cx="310" cy="300" r="3.5" fill="#ea580c"/><circle cx="70" cy="108" r="3.5" fill="#ea580c"/><text transform="rotate(38.66 207.5 262)" x="207.5" y="262" text-anchor="middle" font-size="11" fill="#166534">M = ₹1,000</text><text transform="rotate(38.66 110 128)" x="110" y="128" text-anchor="middle" font-size="11" fill="#ea580c">M = ₹1,200</text><g stroke="#d97706" stroke-width="1.8" fill="#d97706"><line x1="188" y1="230" x2="214" y2="230"/><polygon points="218,230 210,226 210,234"/><line x1="112" y1="170" x2="138" y2="170"/><polygon points="142,170 134,166 134,174"/></g><g font-size="11" fill="#1c1917" text-anchor="middle"><text x="170" y="316">5</text><text x="270" y="316">10</text><text x="310" y="316">12</text></g><g font-size="11" fill="#1c1917" text-anchor="end"><text x="62" y="112">24</text><text x="62" y="144">20</text><text x="62" y="224">10</text><text x="62" y="316">0</text></g><text x="207" y="336" text-anchor="middle" font-size="11" fill="#1c1917">F (units/wk)</text><text x="575" y="44" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">B · Price of F falls: a pivot</text><text x="575" y="64" text-anchor="middle" font-size="10.5" fill="#166534">slope −2 → −1.6 · intercepts 10 → 12.5, 20 fixed</text><text x="420" y="80" text-anchor="middle" font-size="11" fill="#1c1917">E (units/wk)</text><g stroke="#5eead4" stroke-width="1.2"><line x1="520" y1="300" x2="520" y2="88"/><line x1="420" y1="140" x2="700" y2="140"/></g><g stroke="#1c1917" stroke-width="1.8"><line x1="420" y1="300" x2="700" y2="300"/><line x1="420" y1="300" x2="420" y2="84"/></g><polygon points="700,300 692,296 692,304" fill="#1c1917"/><polygon points="420,84 416,92 424,92" fill="#1c1917"/><line x1="620" y1="300" x2="420" y2="140" stroke="#16a34a" stroke-width="2.6"/><line x1="670" y1="300" x2="420" y2="140" stroke="#ea580c" stroke-width="2.6"/><circle cx="420" cy="140" r="4" fill="#166534"/><circle cx="620" cy="300" r="3.5" fill="#16a34a"/><circle cx="670" cy="300" r="3.5" fill="#ea580c"/><text x="432" y="132" font-size="10.5" fill="#166534">pivot point (0, 20)</text><text transform="rotate(38.66 490 208)" x="490" y="208" text-anchor="middle" font-size="11" fill="#166534">PF = ₹100</text><text transform="rotate(32.6 591.9 240)" x="591.9" y="240" text-anchor="middle" font-size="11" fill="#ea580c">PF = ₹80</text><g stroke="#d97706" stroke-width="1.8" fill="#d97706"><line x1="600" y1="281" x2="630" y2="281"/><polygon points="634,281 626,277 626,285"/></g><g font-size="11" fill="#1c1917" text-anchor="middle"><text x="520" y="316">5</text><text x="620" y="316">10</text><text x="670" y="316">12.5</text></g><g font-size="11" fill="#1c1917" text-anchor="end"><text x="412" y="144">20</text><text x="412" y="224">10</text><text x="412" y="316">0</text></g><text x="560" y="336" text-anchor="middle" font-size="11" fill="#1c1917">F (units/wk)</text></svg>',
    },
    {
      kind: 'derivation',
      title: 'Why Income Shifts Parallel but a Price Pivots',
      statement: 'Show that a change in income moves the budget line parallel to itself, while a change in one price rotates it around the other good intercept.',
      steps: [
        { label: 'Income sits in both intercepts', formula: '\\frac{M}{P_F} \\text{ and } \\frac{M}{P_E}', explanation: 'Both intercepts are proportional to $M$, so a rise in $M$ stretches each by the same factor.' },
        { label: 'Slope carries no income', formula: '-\\frac{P_F}{P_E}', explanation: 'The slope depends only on prices, so the moved line keeps the old direction: the shift is parallel.' },
        { label: 'One price sits in one intercept', formula: '\\frac{M}{P_F} = \\frac{1{,}000}{80} = 12.5', explanation: 'A fall in $P_F$ moves only the F-intercept; the E-intercept $\\frac{M}{P_E}$ is untouched.' },
        { label: 'Slope turns with the price ratio', formula: '-\\frac{80}{50} = -1.6', explanation: 'With the price of F at ₹80 the slope flattens from $-2$ to $-1.6$: the line pivots around $(0, 20)$.' },
      ],
      result: 'Income changes shift the line parallel; a single price change pivots it around the other good intercept.',
    },
    { kind: 'para', text: "One classic twist deserves a paragraph: if money income and both prices are multiplied by the same positive constant, the line does not move at all. The intercepts $\\frac{M}{P_F}$ and $\\frac{M}{P_E}$ are ratios, so the common factor cancels, and the price ratio in the slope is likewise unchanged. A pure relabelling of money — every rupee becoming two rupees — leaves real purchasing power exactly where it stood. The exercises drill this trick, and lesson 1.5 returns to it in exam register." },
    {
      kind: 'terms',
      items: [
        { term: 'F-intercept', def: 'The point where the budget line meets the F-axis, $\\frac{M}{P_F}$: the most F the income can buy when nothing is spent on E.' },
        { term: 'E-intercept', def: 'The point where the budget line meets the E-axis, $\\frac{M}{P_E}$: the most E the income can buy when nothing is spent on F.' },
        { term: 'Market rate of exchange', def: 'The rate at which the market lets one good be swapped for the other along the budget line: $\\frac{P_F}{P_E}$ units of E per unit of F, the absolute value of the slope.' },
        { term: 'Parallel shift', def: 'A movement of the budget line that keeps its slope; caused by an income change with prices fixed.' },
        { term: 'Pivot', def: 'A rotation of the budget line around one intercept; caused by a change in the price of the other good.' },
      ],
    },
    { kind: 'callout', tone: 'insight', title: 'The Line Is the Market Speaking', text: "The slope $-\\frac{P_F}{P_E}$ is not the consumer's opinion; it is the market's standing offer. Give up one unit of F and ₹100 is freed, which buys exactly $\\frac{100}{50} = 2$ more units of E. At these prices the line says: 2 E per F, take it or leave it. Chapter 2 asks whether the consumer takes it — that is where the MRS walks in." },
    { kind: 'heading', text: 'The Slope of the Line versus the MRS: The Doorway to Chapter 2' },
    { kind: 'para', text: "Chapter 1 now holds two slopes, and they measure different things. The marginal rate of substitution from lesson 1.3 is the slope of an indifference curve: it reports what the consumer wants, namely how much E the consumer would willingly give up for one more F at a bundle. The budget line's slope $-\\frac{P_F}{P_E}$ is what the market allows: how much E must be surrendered, at the going prices, to obtain one more F. Wanting on one side, pricing on the other — the consumer's whole problem lives in the gap between the two numbers." },
    { kind: 'para', text: "The doorway to chapter 2 is now visible. If at some affordable bundle the MRS exceeds $\\frac{P_F}{P_E}$, the consumer values an extra F more dearly than the market charges for it, and there are gainful trades along the line. If the MRS falls short, the same logic runs in reverse. The only resting point is where the two slopes match, $MRS = \\frac{P_F}{P_E}$ — the tangency of budget line and indifference curve. We state the condition and stop: deriving the optimal bundle, and then the demand curve, is chapter 2's business." },
    { kind: 'formula', name: 'Budget line', latex: 'P_F F + P_E E = M', note: 'the boundary of the affordable set: spending exactly exhausts income.' },
    { kind: 'formula', name: 'Intercepts', latex: 'F\\text{-intercept} = \\frac{M}{P_F}, \\qquad E\\text{-intercept} = \\frac{M}{P_E}', note: 'the most of each good that income alone can buy.' },
    { kind: 'formula', name: 'Slope of the budget line', latex: '\\frac{\\Delta E}{\\Delta F} = -\\frac{P_F}{P_E}', note: 'the market rate of exchange: units of E per unit of F.' },
    { kind: 'formula', name: 'The tangency doorway', latex: 'MRS = \\frac{P_F}{P_E}', note: "chapter 2's optimum condition, stated here as the doorway — not yet solved." },
    { kind: 'callout', tone: 'warn', title: 'Three Slope Confusions to Avoid', text: "First, the budget slope is negative — $-\\frac{P_F}{P_E}$, not $+\\frac{P_F}{P_E}$ — because more F means less E along the line. Second, a bigger income gives bigger intercepts but the same slope: never read a shift as a turn. Third, the MRS is willingness to trade while the line's slope is the requirement to trade; they coincide only at the optimum, not everywhere. Exams probe exactly these three slips." },
    { kind: 'callout', tone: 'exam', title: 'How This Lesson Is Examined', text: "Exam-style questions on the budget line come in four predictable shapes: compute intercepts and slope from given income and prices; classify a named bundle as inside, on or outside; predict parallel shift versus pivot after a named change; and spot the purchasing-power trick when income and prices scale together. The exercises below drill all four, and lesson 1.5 maps the full exam landscape." },
    { kind: 'para', text: "The chapter's toolkit is now complete on the constraint side. Preferences gave a map, utility numbered it, the MRS measured each curve's local trade-off, and the budget line has fenced off the affordable region. Lesson 1.5 rehearses the whole toolkit on a single consumer and translates it into the register of the class-11/12 Introductory Microeconomics course, before chapter 2 finally lets the two blades of the scissors cut — setting the MRS equal to the market's slope and deriving demand." },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Which expression defines the affordable set for income $M$ and prices $P_F$ and $P_E$?',
          options: ['$P_F F + P_E E = M$', '$P_F F + P_E E \\le M$', '$P_F F + P_E E \\ge M$', '$P_F F = P_E E$'],
          answer: 1,
          explain: 'The set contains every bundle whose cost does not exceed income, which is the weak inequality. The equality describes only the boundary, the budget line. The third option reverses the meaning, and the fourth equates spending across goods — a special case, not the constraint.',
        },
        {
          q: 'With $M = ₹1{,}500$, $P_F = ₹75$ and $P_E = ₹25$, the slope of the budget line is:',
          options: ['$-\\frac{1}{3}$', '$-3$', '$3$', '$-25$'],
          answer: 1,
          explain: 'The slope is $-\\frac{P_F}{P_E} = -\\frac{75}{25} = -3$. The first option inverts the price ratio, the third drops the minus sign, and the fourth subtracts prices instead of dividing them. The sign matters: along the line more F means less E.',
        },
        {
          q: 'Money income rises while both prices stay fixed. The budget line:',
          options: ['pivots around the F-intercept', 'becomes steeper', 'shifts outward parallel to itself', 'pivots around the E-intercept'],
          answer: 2,
          explain: 'Income appears in both intercepts but in neither the slope, so both intercepts stretch in the same proportion and the line keeps its direction. The two pivots describe a single-price change, and the slope $-\\frac{P_F}{P_E}$ cannot change when no price changes.',
        },
        {
          q: 'The price of F falls, with income and the price of E fixed. Which point of the budget line stays put?',
          options: ['The F-intercept', 'Both intercepts', 'The E-intercept', 'The midpoint of the line'],
          answer: 2,
          explain: 'The E-intercept is $\\frac{M}{P_E}$, which involves neither $P_F$ nor anything that moved, so the line pivots around it. The F-intercept $\\frac{M}{P_F}$ rises as $P_F$ falls, so the first option is wrong, and the second would require no change at all.',
        },
        {
          q: 'For $M = ₹1{,}000$, $P_F = ₹100$ and $P_E = ₹50$, the bundle $(5, 9)$ is:',
          options: ['exactly on the line', 'outside the line', 'inside the line with ₹150 unspent', 'inside the line with ₹50 unspent'],
          answer: 3,
          explain: 'The cost is $100 \\times 5 + 50 \\times 9 = 500 + 450 = ₹950$, which is ₹50 below income, so the bundle lies inside the line with ₹50 to spare. The first option needs cost exactly ₹1,000, the second needs cost above it, and the third miscomputes the slack.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises',
      sets: [
        {
          level: 'L2',
          questions: [
            {
              q: 'For $M = ₹2{,}400$, $P_F = ₹120$ and $P_E = ₹80$, write the budget line, find both intercepts and the slope, and classify the bundle $(10, 12)$.',
              solution: [
                'Write the constraint $120F + 80E \\le 2{,}400$; the line is its boundary $120F + 80E = 2{,}400$.',
                'Set $E = 0$: the F-intercept is $F = \\frac{2{,}400}{120} = 20$.',
                'Set $F = 0$: the E-intercept is $E = \\frac{2{,}400}{80} = 30$.',
                'So the slope is $-\\frac{120}{80} = -1.5$.',
                'Check the bundle: cost $= 120 \\times 10 + 80 \\times 12 = 1{,}200 + 960 = 2{,}160 < 2{,}400$.',
                'Hence $(10, 12)$ is inside the line with ₹240 of income unspent.',
              ],
              answer: 'Line from (20, 0) to (0, 30) with slope −1.5; (10, 12) is inside with ₹240 unspent.',
            },
            {
              q: 'Income rises from ₹2,400 to ₹3,000 with prices unchanged at ₹120 and ₹80. Find the new intercepts and slope, and describe the movement of the line.',
              solution: [
                'New F-intercept: $\\frac{3{,}000}{120} = 25$.',
                'New E-intercept: $\\frac{3{,}000}{80} = 37.5$.',
                'Take the slope: still $-\\frac{120}{80} = -1.5$, since no price moved.',
                'So both intercepts stretch by the factor $\\frac{3{,}000}{2{,}400} = 1.25$ in the same proportion.',
                'Hence the line shifts outward parallel to itself.',
              ],
              answer: 'Intercepts 25 and 37.5, slope unchanged at −1.5: a parallel outward shift.',
            },
            {
              q: 'Return to $M = ₹2{,}400$ and $P_E = ₹80$, but let $P_F$ fall from ₹120 to ₹96. Find the new intercepts and slope, and state the fixed point of the movement.',
              solution: [
                'New F-intercept: $\\frac{2{,}400}{96} = 25$.',
                'Take the E-intercept: $\\frac{2{,}400}{80} = 30$, unchanged because $M$ and $P_E$ did not move.',
                'So the new slope is $-\\frac{96}{80} = -1.2$, flatter than $-1.5$.',
                'Check the fixed point: the E-intercept $(0, 30)$ is anchored, so the line pivots outward around it.',
                'Hence each unit of F now costs only $\\frac{96}{80} = 1.2$ units of E at the margin.',
              ],
              answer: 'Intercepts 25 and 30, slope −1.2: an outward pivot around the E-intercept (0, 30).',
              figures: [
                {
                  caption: 'The pivot of exercise 3: the E-intercept (0, 30) is anchored while the F-intercept moves out from 20 to 25 as the price of F falls.',
                  svg: '<svg viewBox="0 0 320 234" width="100%" role="img" aria-label="Mini diagram: the budget line pivots around the E-intercept (0, 30) as the F-intercept moves from 20 to 25"><g stroke="#1c1917" stroke-width="1.4"><line x1="40" y1="195" x2="300" y2="195"/><line x1="40" y1="195" x2="40" y2="30"/></g><polygon points="300,195 292,191 292,199" fill="#1c1917"/><polygon points="40,30 36,38 44,38" fill="#1c1917"/><line x1="240" y1="195" x2="40" y2="45" stroke="#16a34a" stroke-width="2.2"/><line x1="290" y1="195" x2="40" y2="45" stroke="#ea580c" stroke-width="2.2"/><circle cx="40" cy="45" r="3.5" fill="#166534"/><circle cx="240" cy="195" r="3" fill="#16a34a"/><circle cx="290" cy="195" r="3" fill="#ea580c"/><text x="50" y="40" font-size="10.5" fill="#166534">pivot (0, 30)</text><text x="185" y="120" font-size="10.5" fill="#0f766e">slope −1.5 → −1.2</text><g stroke="#d97706" stroke-width="1.6" fill="#d97706"><line x1="218" y1="175" x2="250" y2="175"/><polygon points="254,175 246,171 246,179"/></g><g font-size="10.5" fill="#1c1917" text-anchor="middle"><text x="240" y="209">20</text><text x="290" y="209">25</text><text x="170" y="220">F (units)</text></g><g font-size="10.5" fill="#1c1917" text-anchor="end"><text x="32" y="49">30</text></g><text x="40" y="20" font-size="10.5" fill="#1c1917" text-anchor="middle">E (units)</text></svg>',
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style: a consumer has $M = ₹1{,}600$, $P_F = ₹80$ and $P_E = ₹40$. Write the budget line, give both intercepts and the slope, and state the economic meaning of that slope.',
              solution: [
                'Write the line: $80F + 40E = 1{,}600$.',
                'F-intercept: $\\frac{1{,}600}{80} = 20$; E-intercept: $\\frac{1{,}600}{40} = 40$.',
                'So the slope is $-\\frac{80}{40} = -2$.',
                'Read the meaning: giving up one unit of F frees ₹80, which buys exactly 2 more units of E.',
                'Hence the market offers 2 E per F along the line — the market rate of exchange.',
              ],
              answer: 'From (20, 0) to (0, 40) with slope −2: the market offers 2 units of E per unit of F.',
            },
            {
              q: 'Exam-style: for the same income and prices, what happens to the budget line if income and both prices double, to $M = ₹3{,}200$, $P_F = ₹160$ and $P_E = ₹80$? Classify the bundle $(12, 8)$ before and after.',
              solution: [
                'New F-intercept: $\\frac{3{,}200}{160} = 20$; new E-intercept: $\\frac{3{,}200}{80} = 40$ — identical to the old ones.',
                'So the slope stays $-\\frac{160}{80} = -2$, and the line does not move: the common factor cancels in every ratio.',
                'Check before: cost $= 80 \\times 12 + 40 \\times 8 = 960 + 320 = 1{,}280 < 1{,}600$, inside with ₹320 unspent.',
                'Check after: cost $= 160 \\times 12 + 80 \\times 8 = 1{,}920 + 640 = 2{,}560 < 3{,}200$, inside with ₹640 unspent.',
                'Hence the classification is unchanged — the same real bundle, priced in money twice the size.',
              ],
              answer: 'The line is unchanged; (12, 8) stays inside, with the money slack doubling from ₹320 to ₹640.',
            },
            {
              q: "Exam-style: at a bundle the consumer's MRS of F for E is 3, while $\\frac{P_F}{P_E} = 2$ with $P_F = ₹100$ and $P_E = ₹50$. Compare the two numbers and state the direction of the incentive along the budget line.",
              solution: [
                'Read the MRS: the consumer would give up to 3 units of E for one more F.',
                'Read the market: it asks only $\\frac{100}{50} = 2$ units of E per unit of F.',
                'Compare: $3 > 2$, so the consumer values an extra F more dearly than the market charges for it.',
                'So moving along the line — trading E for F — is worth more to the consumer than it costs.',
                'Hence the incentive points toward more F and less E; where it stops is chapter 2 tangency, $MRS = \\frac{P_F}{P_E}$.',
              ],
              answer: 'MRS 3 exceeds the market rate 2, so the consumer gains by moving along the line toward more F and less E.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson5: Lesson = {
  id: 'micro-introductory-microeconomics-introduction-theory-of-consumer-behaviour',
  number: '1.5',
  title: 'Introductory Microeconomics: Introduction, Theory of Consumer Behaviour',
  concepts: [
    'the consumer\'s problem',
    'indifference map',
    'budget line and budget set',
    'marginal utility from a total-utility table',
    'MRS and the classification of goods',
    'ordinal invariance of utility',
    'the doorway to consumer equilibrium',
  ],
  objectives: [
    'State the consumer\'s problem formally and name the lesson of this chapter that built each piece of it',
    'Compute utility levels, MRS values, budget intercepts and slopes from one consumer\'s four facts',
    'Test any bundle against a budget line and report its cost, position and utility',
    'Sort an examination question into one of four shapes and execute the matching first move',
    'State which half of the consumer\'s problem this chapter solved and which half belongs to Chapter 2',
  ],
  prerequisites: ['micro-the-budget-line', 'micro-indifference-geometry'],
  blocks: [
    {
      kind: 'para',
      text: 'This lesson is the hinge of the chapter. Lessons 1.1 to 1.4 built the theory of consumer behaviour piece by piece — axioms, utility, indifference geometry, the budget line. It is time to look up from the construction and settle three questions a closing lesson owes its reader. Where does this road sit on the wider map of the subject? What can you now do with the whole toolkit in one pass? What, honestly, has this chapter not yet done? The last question matters most: the chapter has formalised the wanting side of the consumer\'s problem only, and this lesson says so plainly before it lets you through to Chapter 2.',
    },
    { kind: 'heading', text: 'One Road, Two Registers' },
    {
      kind: 'para',
      text: 'The Class 11 and 12 Introductory Microeconomics course — the NCERT-style arc that school boards walk and the UGC NET unit-1 syllabus echoes — travels exactly the road this chapter has travelled. It introduces the consumer, states what the consumer wants through utility and its diminishing marginal step, draws the same wants as indifference curves, states what the market permits through the budget line, and closes with the consumer\'s equilibrium. This chapter took the same steps in the same order with heavier machinery: preference built from axioms, utility demoted from measuring rod to ranking device, ranking turned into geometry, the market\'s constraint drawn last. It is one road.',
    },
    {
      kind: 'para',
      text: 'The two registers differ in accent, not in route. The school register still computes total and marginal utility from tables, as though satisfaction came in units called utils; Lesson 1.2 proved that only the ordering of those numbers carries meaning. Nothing conflicts. A utility table records one consumer\'s rankings in computable form, and the ordinal view is the honest account of what the table means. When an examination asks you to read marginal utility off a table, it is testing differences and directions of change — an ordinal skill wearing cardinal clothing.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Why the school register still says utils',
      text: 'Through the 1920s consumer theory treated utility as a measurable quantity. In the 1930s Hicks and Allen showed that everything the theory needs survives on rankings alone, and the profession went ordinal; this book follows. The introductory register keeps the older vocabulary because total-utility tables make diminishing valuation computable with school arithmetic. Read utils as a bookkeeping fiction for ranking.',
    },
    {
      kind: 'table',
      caption: 'The same road in two registers',
      head: ['Introductory register says', 'This chapter said', 'Where'],
      rows: [
        ['Utility measures satisfaction in utils', 'Utility ranks bundles; only order matters', 'Lesson 1.2'],
        ['Marginal utility diminishes', 'The MRS falls along each indifference curve', 'Lessons 1.2, 1.3'],
        ['Curves slope down, convex, never cross', 'Derived from the axioms of preference', 'Lesson 1.3'],
        ['Budget line shows what income buys', 'The budget set is the affordable half of the plane; slope is the price ratio', 'Lesson 1.4'],
        ['Equilibrium: equalise MU per rupee', 'Named here as the doorway; solved as tangency', 'Chapter 2'],
      ],
    },
    { kind: 'heading', text: 'One Consumer, the Whole Toolkit' },
    {
      kind: 'para',
      text: 'Now the rehearsal. Take one consumer — call her Meera — with one utility function, one income and two prices, and run every tool from the chapter across her in a single pass. Meera consumes food, $F$ units, and entertainment, $E$ units. Her preferences are represented by $U = F \\cdot E$; her income is ₹1,000; food sells at ₹100 per unit and entertainment at ₹50 per unit. Four facts — one function, one income, two prices — and every number below is computed from them alone.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The consumer\'s problem',
      text: 'The consumer\'s problem is said to be given when a utility function $U(F, E)$, an income $M$ and a price for each good are specified. Formally: choose $(F, E)$ to maximise $U(F, E)$ subject to $p_F F + p_E E \\le M$ and $F, E \\ge 0$. This chapter has assembled every piece of that sentence except the word maximise; the maximisation is Chapter 2\'s work.',
    },
    {
      kind: 'para',
      text: 'For example, spelled out for Meera the problem reads:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'choose a bundle $(F, E)$ of food and entertainment;',
        'maximise the utility $U = F \\cdot E$;',
        'subject to $100F + 50E \\le 1000$ and $F, E \\ge 0$.',
      ],
    },
    {
      kind: 'derivation',
      title: 'The slope of an indifference curve',
      statement: 'For preferences $U = F \\cdot E$, derive the marginal rate of substitution at any bundle and check that it falls along a curve.',
      steps: [
        {
          label: 'Fix a utility level',
          formula: 'F \\cdot E = \\overline{U}',
          explanation: 'An indifference curve is the set of bundles whose utility equals a fixed level $\\overline{U}$; the mix changes, the level does not.',
        },
        {
          label: 'Differentiate implicitly',
          formula: 'E\\,dF + F\\,dE = 0',
          explanation: 'The total change in the product must be zero along the curve, because utility does not change there.',
        },
        {
          label: 'Solve for the slope',
          formula: '\\frac{dE}{dF} = -\\frac{E}{F}',
          explanation: 'Rearranging gives the slope of the curve; it is negative, exactly as monotonicity demands.',
        },
        {
          label: 'Take the absolute value',
          formula: 'MRS = \\frac{E}{F} = \\frac{MU_F}{MU_E}',
          explanation: 'The MRS is the absolute slope; since $MU_F = E$ and $MU_E = F$, the calculus route and the marginal-utility ratio route agree.',
        },
      ],
      result: 'Thus $MRS = E/F$ at every bundle, and it falls as $F$ rises along any curve — the convexity Lesson 1.3 assumed, now computed.',
    },
    {
      kind: 'formula',
      name: 'Marginal rate of substitution',
      latex: 'MRS = \\frac{MU_F}{MU_E} = \\left|\\frac{dE}{dF}\\right|',
      note: 'Prices one good in units of the other from the preference side; for Meera it equals $E/F$.',
    },
    {
      kind: 'example',
      title: 'Compute three utility levels and three bundles on each',
      steps: [
        'Setup: with $U = F \\cdot E$ a bundle\'s utility is the product of its coordinates, so curves can be listed through factor pairs.',
        'Level 16: bundles with product 16 include $(2, 8)$, $(4, 4)$ and $(8, 2)$, since $2 \\times 8 = 4 \\times 4 = 8 \\times 2 = 16$.',
        'Level 32: $(2, 16)$, $(4, 8)$ and $(8, 4)$, since $2 \\times 16 = 4 \\times 8 = 8 \\times 4 = 32$.',
        'Level 48: $(4, 12)$, $(6, 8)$ and $(12, 4)$, since $4 \\times 12 = 6 \\times 8 = 12 \\times 4 = 48$.',
        'Hence the map holds three curves, $U = 16$, $U = 32$ and $U = 48$, each a rectangular hyperbola $E = \\overline{U}/F$, with utility rising outward.',
      ],
      answer: 'Three levels — 16, 32 and 48 — traced by the listed bundles; higher curves, better bundles.',
    },
    {
      kind: 'para',
      text: 'Two facts from Lesson 1.3 sit inside that computation. The curves never cross: a crossing point would have to rank above and below itself at once. Each curve is convex, because the MRS falls along it. On $U = 32$, at $(4, 8)$ the MRS is $8/4 = 2$ — two units of entertainment for one more unit of food. Further along, at $(8, 4)$, it has fallen to $4/8 = 0.5$ — half a unit now suffices. Willingness to substitute melts as food accumulates: the convexity axiom made arithmetic.',
    },
    {
      kind: 'derivation',
      title: 'Intercepts and slope of the budget line',
      statement: 'From income ₹1,000 and prices ₹100 and ₹50, derive the intercepts and slope of the budget line.',
      steps: [
        {
          label: 'State the constraint',
          formula: '100F + 50E = 1000',
          explanation: 'Spending the whole income on the two goods gives the boundary of the budget set of Lesson 1.4.',
        },
        {
          label: 'Set entertainment to zero',
          formula: 'F = \\frac{1000}{100} = 10',
          explanation: 'The horizontal intercept is what income buys if every rupee goes on food.',
        },
        {
          label: 'Set food to zero',
          formula: 'E = \\frac{1000}{50} = 20',
          explanation: 'The vertical intercept is what income buys if every rupee goes on entertainment.',
        },
        {
          label: 'Solve for E',
          formula: 'E = 20 - 2F',
          explanation: 'Dividing through by 50 puts the line in slope-intercept form; the coefficient on $F$ is the slope.',
        },
      ],
      result: 'Thus the line runs from $(10, 0)$ to $(0, 20)$ with slope $-2$: the market surrenders two units of entertainment per unit of food given up.',
    },
    {
      kind: 'formula',
      name: 'The budget line',
      latex: 'p_F F + p_E E = M \\ \\Rightarrow\\ E = \\frac{M}{p_E} - \\frac{p_F}{p_E}\\,F',
      note: 'Intercepts are income over own price; the slope is the price ratio. Use for every budget question.',
    },
    {
      kind: 'example',
      title: 'Test three bundles: inside, on and outside the line',
      steps: [
        'Setup: a bundle costs $100F + 50E$ rupees and is affordable exactly when that cost does not exceed ₹1,000, as the figure below shows.',
        'Bundle A $(2, 8)$: cost = 100 × 2 + 50 × 8 = 200 + 400 = ₹600, so ₹400 goes unspent and A lies inside the line; utility $2 \\times 8 = 16$.',
        'Bundle B $(6, 8)$: cost = 100 × 6 + 50 × 8 = 600 + 400 = ₹1,000, the whole income, so B lies exactly on the line; utility $6 \\times 8 = 48$.',
        'Bundle C $(12, 4)$: cost = 100 × 12 + 50 × 4 = 1200 + 200 = ₹1,400, beyond the income, so C lies outside; utility $12 \\times 4 = 48$.',
        'Hence the bundles sit inside, on and beyond the line, with costs ₹600, ₹1,000 and ₹1,400 and utilities 16, 48 and 48.',
      ],
      answer: 'A inside at ₹600, U = 16; B on the line at ₹1,000, U = 48; C outside at ₹1,400, U = 48.',
    },
    {
      kind: 'table',
      caption: 'Meera\'s three test bundles at a glance',
      head: ['Bundle', 'Cost computation', 'Cost', 'Position', 'Utility'],
      rows: [
        ['A (2, 8)', '100×2 + 50×8 = 600', '₹600', 'inside — ₹400 unspent', '16'],
        ['B (6, 8)', '100×6 + 50×8 = 1,000', '₹1,000', 'on the line', '48'],
        ['C (12, 4)', '100×12 + 50×4 = 1,400', '₹1,400', 'outside — unaffordable', '48'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The whole chapter on one diagram: the indifference map of U = F·E with curves U = 16, 32 and 48, the budget line 100F + 50E = ₹1,000 from (0, 20) to (10, 0), and the shaded budget set. A (2, 8) sits inside at cost ₹600 on the lowest curve; B (6, 8) spends exactly ₹1,000 and reaches U = 48; C (12, 4) costs ₹1,400 on the same curve as B — the two bundles are equally wanted, but only B is affordable.',
      svg: '<svg viewBox="0 0 680 460" role="img" aria-label="Indifference map of U = F times E with curves at utility 16, 32 and 48, the budget line from (0, 20) to (10, 0), and bundles A, B and C inside, on and outside the line" style="width:100%;height:auto"><rect x="0" y="0" width="680" height="460" fill="#ffffff"/><polygon points="70,400 70,100 401.3,400" fill="#fef3c7" opacity="0.55"/><polyline points="103.1,160 106.4,182.5 109.8,200.1 114.7,221.9 119.7,240 128,263.1 136.3,280 152.8,304 169.4,320.1 185.9,331.4 202.5,340 235.6,352 268.8,360 335,370 401.3,376 467.5,380.1 533.8,383.1 600,385" fill="none" stroke="#0f766e" stroke-width="2.2" stroke-linejoin="round"/><polyline points="136.3,160 142.9,182.5 149.5,200.1 159.4,221.9 169.4,240 185.9,263.1 202.5,280 235.6,304 268.8,320.1 301.9,331.4 335,340 401.3,352 467.5,360 533.8,365.7 600,370" fill="none" stroke="#0f766e" stroke-width="2.2" stroke-linejoin="round"/><polyline points="169.4,160 179.3,182.5 189.3,200.1 204.2,221.9 219.1,240 243.9,263.1 268.8,280 301.9,297.1 335,310 388,325 467.5,340 533.8,348.6 600,355" fill="none" stroke="#0f766e" stroke-width="2.2" stroke-linejoin="round"/><line x1="70" y1="100" x2="401.3" y2="400" stroke="#d97706" stroke-width="2.6"/><line x1="70" y1="400" x2="611" y2="400" stroke="#1c1917" stroke-width="1.6"/><line x1="70" y1="400" x2="70" y2="39" stroke="#1c1917" stroke-width="1.6"/><polygon points="620,400 611,396 611,404" fill="#1c1917"/><polygon points="70,30 65.5,39 74.5,39" fill="#1c1917"/><line x1="64" y1="340" x2="70" y2="340" stroke="#1c1917" stroke-width="1.4"/><text x="58" y="343.5" text-anchor="end" font-size="10.5" fill="#166534">4</text><line x1="64" y1="280" x2="70" y2="280" stroke="#1c1917" stroke-width="1.4"/><text x="58" y="283.5" text-anchor="end" font-size="10.5" fill="#166534">8</text><line x1="64" y1="220" x2="70" y2="220" stroke="#1c1917" stroke-width="1.4"/><text x="58" y="223.5" text-anchor="end" font-size="10.5" fill="#166534">12</text><line x1="64" y1="160" x2="70" y2="160" stroke="#1c1917" stroke-width="1.4"/><text x="58" y="163.5" text-anchor="end" font-size="10.5" fill="#166534">16</text><line x1="64" y1="100" x2="70" y2="100" stroke="#1c1917" stroke-width="1.4"/><text x="58" y="103.5" text-anchor="end" font-size="10.5" fill="#166534">20</text><text x="58" y="404" text-anchor="end" font-size="10.5" fill="#166534">0</text><line x1="136.3" y1="400" x2="136.3" y2="405" stroke="#1c1917" stroke-width="1.4"/><text x="136.3" y="418" text-anchor="middle" font-size="10.5" fill="#166534">2</text><line x1="202.5" y1="400" x2="202.5" y2="405" stroke="#1c1917" stroke-width="1.4"/><text x="202.5" y="418" text-anchor="middle" font-size="10.5" fill="#166534">4</text><line x1="268.8" y1="400" x2="268.8" y2="405" stroke="#1c1917" stroke-width="1.4"/><text x="268.8" y="418" text-anchor="middle" font-size="10.5" fill="#166534">6</text><line x1="335" y1="400" x2="335" y2="405" stroke="#1c1917" stroke-width="1.4"/><text x="335" y="418" text-anchor="middle" font-size="10.5" fill="#166534">8</text><line x1="401.3" y1="400" x2="401.3" y2="405" stroke="#1c1917" stroke-width="1.4"/><text x="401.3" y="418" text-anchor="middle" font-size="10.5" fill="#166534">10</text><line x1="467.5" y1="400" x2="467.5" y2="405" stroke="#1c1917" stroke-width="1.4"/><text x="467.5" y="418" text-anchor="middle" font-size="10.5" fill="#166534">12</text><line x1="533.8" y1="400" x2="533.8" y2="405" stroke="#1c1917" stroke-width="1.4"/><text x="533.8" y="418" text-anchor="middle" font-size="10.5" fill="#166534">14</text><line x1="600" y1="400" x2="600" y2="405" stroke="#1c1917" stroke-width="1.4"/><text x="600" y="418" text-anchor="middle" font-size="10.5" fill="#166534">16</text><text x="345" y="434" text-anchor="middle" font-size="11.5" fill="#166534">F — food (units)</text><text transform="rotate(-90 26 220)" x="26" y="220" text-anchor="middle" font-size="11.5" fill="#166534">E — entertainment (units)</text><text x="82" y="84" font-size="11.5" font-weight="bold" fill="#d97706">Budget line: 100F + 50E = ₹1,000</text><text x="150" y="390" font-size="10.5" font-style="italic" fill="#166534">budget set — all affordable bundles</text><text x="608" y="389" font-size="11" font-weight="bold" fill="#0f766e">U = 16</text><text x="608" y="374" font-size="11" font-weight="bold" fill="#0f766e">U = 32</text><text x="608" y="359" font-size="11" font-weight="bold" fill="#0f766e">U = 48</text><line x1="129" y1="286" x2="105" y2="325" stroke="#16a34a" stroke-width="1.3"/><circle cx="136.3" cy="280" r="5" fill="#ffffff" stroke="#16a34a" stroke-width="2.4"/><text x="74" y="340" font-size="11" font-weight="bold" fill="#166534">A (2, 8)</text><text x="74" y="354" font-size="11" fill="#166534">₹600 · U = 16 · inside</text><line x1="276" y1="277" x2="291" y2="266" stroke="#d97706" stroke-width="1.3"/><circle cx="268.8" cy="280" r="5" fill="#ffffff" stroke="#d97706" stroke-width="2.4"/><text x="295" y="262" font-size="11" font-weight="bold" fill="#166534">B (6, 8)</text><text x="295" y="276" font-size="11" fill="#166534">₹1,000 · U = 48 · on the line</text><line x1="473" y1="335" x2="487" y2="326" stroke="#dc2626" stroke-width="1.3"/><circle cx="467.5" cy="340" r="5" fill="#ffffff" stroke="#dc2626" stroke-width="2.4"/><text x="492" y="318" font-size="11" font-weight="bold" fill="#dc2626">C (12, 4)</text><text x="492" y="332" font-size="11" fill="#dc2626">₹1,400 · U = 48 · outside</text></svg>',
    },
    {
      kind: 'para',
      text: 'Read the figure slowly; it holds the whole chapter. The shaded region is the budget set — every bundle Meera can have. A sits inside it with ₹400 unspent, on the lowest of the three curves: money left over is satisfaction left on the table. B spends the whole income and reaches utility 48. C carries utility 48 too — same indifference curve as B — but costs ₹1,400 and lies beyond the line. Meera is indifferent between B and C; the market is not. Wanting and affording are different facts.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: '48 is a ranking code, not a quantity',
      text: 'Meera\'s utility of 48 does not mean 48 units of satisfaction, does not make her twice as well off as at a bundle rated 24, and cannot be compared with another consumer\'s 60. It only licenses sentences of the form: Meera ranks B above every bundle rated below 48.',
    },
    { kind: 'heading', text: 'The Examination Register: Four Shapes' },
    {
      kind: 'para',
      text: 'Questions on the consumer in the UGC NET Economics paper and in board-style examinations do not arrive from an infinite space. They resolve into four shapes, and this chapter has armed you for every one. The discipline to build: name the shape of a question before your pen touches the paper, because the name determines the first move. A table means differences; a classification means reading the MRS; a budget means dividing income by prices; a transformation means checking whether the map increases.',
    },
    {
      kind: 'para',
      text: 'Each shape rehearses one lesson. Shape 1 is the utility register of Lesson 1.2 in tabular clothing; Shape 2 is the geometry of Lesson 1.3; Shape 3 is the arithmetic of Lesson 1.4; Shape 4 is the ordinal discipline itself. One exam-style example of each follows, and the map at the end of the section compresses all four into one revision card.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'Shape 1 — compute marginal utility from a table of total utility: take first differences.',
        'Shape 2 — classify goods as perfect substitutes or complements from the behaviour of the MRS.',
        'Shape 3 — compute a budget line\'s intercepts and slope from income and prices, and test a bundle against it.',
        'Shape 4 — verify that a transformation of utility preserves the ordering of bundles.',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'How to use the four shapes',
      text: 'The four examples below are labelled exam-style: they imitate the register of board and NET questions without claiming to be any real paper\'s question. Drill one of each shape until the first move is automatic — together they cover the whole of Lessons 1.1 to 1.4.',
    },
    {
      kind: 'example',
      title: 'Exam-style, Shape 1: marginal utility from a total-utility table',
      steps: [
        'Setup: total utility from successive cups of tea is 12, 22, 30, 36 and 40 for cups one to five.',
        'Marginal utility is the change from one more cup: $MU_n = TU_n - TU_{n-1}$, with the first marginal equal to the first total.',
        'So $MU_1 = 12$, $MU_2 = 22 - 12 = 10$, $MU_3 = 30 - 22 = 8$, $MU_4 = 36 - 30 = 6$ and $MU_5 = 40 - 36 = 4$.',
        'Every marginal is positive and each is smaller than the last: total utility rises at a decreasing rate.',
        'Hence the MU row reads 12, 10, 8, 6, 4 — diminishing marginal utility at every step.',
      ],
      answer: 'MU = 12, 10, 8, 6, 4; total utility rises in ever-smaller steps.',
    },
    {
      kind: 'formula',
      name: 'Marginal utility from total utility',
      latex: 'MU_n = TU_n - TU_{n-1}',
      note: 'Take differences down the table; the sign and the direction of change are the ordinal content.',
    },
    {
      kind: 'example',
      title: 'Exam-style, Shape 2: classify the goods from MRS behaviour',
      steps: [
        'Setup: consumer X\'s MRS of food for entertainment equals 2 at every bundle; consumer Y\'s curves are L-shaped with kinks on $E = F$.',
        'For X, a constant MRS means straight-line indifference curves of slope $-2$: the rate of substitution never changes.',
        'So X\'s goods are perfect substitutes — one unit of food always compensates for two units of entertainment.',
        'For Y, along the horizontal arm extra entertainment adds nothing, so the MRS is 0; along the vertical arm it is not defined.',
        'So Y\'s goods are perfect complements — consumed one for one, like left shoes and right shoes.',
        'Hence constant MRS is the signature of substitutes, L-shaped curves of complements.',
      ],
      answer: 'X: perfect substitutes, straight lines of slope −2; Y: perfect complements, L-shapes kinked at E = F.',
    },
    {
      kind: 'example',
      title: 'Exam-style, Shape 3: budget intercepts, slope and one test bundle',
      steps: [
        'Setup: income ₹900, price of F ₹150, price of E ₹75.',
        'Horizontal intercept: $900/150 = 6$ — six units of F if all income goes on food.',
        'Vertical intercept: $900/75 = 12$ — twelve units of E if all income goes on entertainment.',
        'Slope: $-150/75 = -2$ — two units of E per unit of F surrendered.',
        'Test $(4, 5)$: cost = 150 × 4 + 75 × 5 = 600 + 375 = ₹975, which exceeds ₹900.',
        'Hence the line runs from (6, 0) to (0, 12) with slope −2, and (4, 5) lies outside it by ₹75.',
      ],
      answer: 'Intercepts 6 and 12, slope −2; (4, 5) costs ₹975 and is unaffordable.',
    },
    {
      kind: 'example',
      title: 'Exam-style, Shape 4: verify that a transformation preserves the ordering',
      steps: [
        'Setup: three bundles carry utilities 16, 32 and 48; the ranking is 48 first, 32 second, 16 last.',
        'Apply $V = 5U + 3$: the values become $5(16) + 3 = 83$, $5(32) + 3 = 163$ and $5(48) + 3 = 243$.',
        'Check: $83 < 163 < 243$, so the best bundle still carries the largest value — the ranking survives.',
        'Contrast $W = 10 - U$, which sends 16, 32, 48 to $-6$, $-22$ and $-38$ and reverses the ranking.',
        'Hence $V$ is strictly increasing — admissible — and $W$ is not.',
      ],
      answer: 'V preserves the order: 83 < 163 < 243. Only strictly increasing transformations keep a ranking.',
    },
    {
      kind: 'formula',
      name: 'Ordinal invariance',
      latex: 'V = g(U), \\quad g \\text{ strictly increasing} \\ \\Rightarrow \\text{ same ranking}',
      note: 'Multiplying by a positive constant, adding a constant or raising positive utility to a power all preserve rankings; decreasing maps reverse them.',
    },
    {
      kind: 'para',
      text: 'The map below compresses the four shapes into one revision card: each panel names the shape, shows its skeleton and carries the cue that answers it.',
    },
    {
      kind: 'figure',
      caption: 'The four shapes of consumer-theory questions, one worked cue per shape. Top left: marginal utility is the first difference of total utility — MU₃ = 30 − 22 = 8, the third cup highlighted. Top right: a constant MRS draws straight-line curves and means perfect substitutes; L-shaped curves kinked on a ray mean perfect complements. Bottom left: intercepts are income divided by own price — 6 and 12 — and the slope is the price ratio −2. Bottom right: the strictly increasing map V = 5U + 3 carries 16, 32, 48 to 83, 163, 243 and keeps every ranking.',
      svg: '<svg viewBox="0 0 660 512" role="img" aria-label="Four examination question shapes in a two-by-two grid: marginal utility from a table, classifying goods from MRS behaviour, budget intercepts and slope, and order-preserving utility transformations" style="width:100%;height:auto"><rect x="0" y="0" width="660" height="512" fill="#ffffff"/><text x="330" y="24" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#166534">The four shapes of consumer-theory questions</text><rect x="14" y="40" width="316" height="222" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><rect x="330" y="40" width="316" height="222" rx="10" fill="#ffedd5" stroke="#0f766e" stroke-width="1.6"/><rect x="14" y="274" width="316" height="222" rx="10" fill="#ffedd5" stroke="#0f766e" stroke-width="1.6"/><rect x="330" y="274" width="316" height="222" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><text x="30" y="64" font-size="12" font-weight="bold" fill="#166534">Shape 1 · Marginal utility from a table</text><rect x="30" y="80" width="281" height="72" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/><rect x="164" y="128" width="49" height="24" fill="#ffedd5"/><line x1="66" y1="80" x2="66" y2="152" stroke="#0f766e" stroke-width="1.2"/><line x1="115" y1="80" x2="115" y2="152" stroke="#0f766e" stroke-width="1.2"/><line x1="164" y1="80" x2="164" y2="152" stroke="#0f766e" stroke-width="1.2"/><line x1="213" y1="80" x2="213" y2="152" stroke="#0f766e" stroke-width="1.2"/><line x1="262" y1="80" x2="262" y2="152" stroke="#0f766e" stroke-width="1.2"/><line x1="30" y1="104" x2="311" y2="104" stroke="#0f766e" stroke-width="1.2"/><line x1="30" y1="128" x2="311" y2="128" stroke="#0f766e" stroke-width="1.2"/><text x="48" y="97" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#166534">Cup</text><text x="90.5" y="97" text-anchor="middle" font-size="10.5" fill="#166534">1</text><text x="139.5" y="97" text-anchor="middle" font-size="10.5" fill="#166534">2</text><text x="188.5" y="97" text-anchor="middle" font-size="10.5" fill="#166534">3</text><text x="237.5" y="97" text-anchor="middle" font-size="10.5" fill="#166534">4</text><text x="286.5" y="97" text-anchor="middle" font-size="10.5" fill="#166534">5</text><text x="48" y="121" text-anchor="middle" font-size="10.5" fill="#166534">TU</text><text x="90.5" y="121" text-anchor="middle" font-size="10.5" fill="#166534">12</text><text x="139.5" y="121" text-anchor="middle" font-size="10.5" fill="#166534">22</text><text x="188.5" y="121" text-anchor="middle" font-size="10.5" fill="#166534">30</text><text x="237.5" y="121" text-anchor="middle" font-size="10.5" fill="#166534">36</text><text x="286.5" y="121" text-anchor="middle" font-size="10.5" fill="#166534">40</text><text x="48" y="145" text-anchor="middle" font-size="10.5" fill="#166534">MU</text><text x="90.5" y="145" text-anchor="middle" font-size="10.5" fill="#166534">12</text><text x="139.5" y="145" text-anchor="middle" font-size="10.5" fill="#166534">10</text><text x="188.5" y="145" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#166534">8</text><text x="237.5" y="145" text-anchor="middle" font-size="10.5" fill="#166534">6</text><text x="286.5" y="145" text-anchor="middle" font-size="10.5" fill="#166534">4</text><text x="30" y="230" font-size="10.5" font-weight="bold" fill="#0d9488">MU₃ = TU₃ − TU₂ = 30 − 22 = 8</text><text x="30" y="244" font-size="10.5" fill="#0d9488">each marginal utility is the change in total utility</text><text x="346" y="64" font-size="12" font-weight="bold" fill="#166534">Shape 2 · Classify the goods from the MRS</text><rect x="346" y="84" width="138" height="96" fill="#ffffff" stroke="#0f766e" stroke-width="1.2"/><line x1="354" y1="92" x2="354" y2="172" stroke="#1c1917" stroke-width="1.4"/><line x1="354" y1="172" x2="470" y2="172" stroke="#1c1917" stroke-width="1.4"/><line x1="362" y1="110" x2="422" y2="170" stroke="#0f766e" stroke-width="2"/><line x1="392" y1="104" x2="452" y2="164" stroke="#0f766e" stroke-width="2"/><text x="474" y="168" font-size="10.5" fill="#166534">F</text><text x="347" y="99" font-size="10.5" fill="#166534">E</text><text x="415" y="192" text-anchor="middle" font-size="10.5" fill="#166534">straight lines — substitutes</text><rect x="494" y="84" width="138" height="96" fill="#ffffff" stroke="#0f766e" stroke-width="1.2"/><line x1="502" y1="92" x2="502" y2="172" stroke="#1c1917" stroke-width="1.4"/><line x1="502" y1="172" x2="618" y2="172" stroke="#1c1917" stroke-width="1.4"/><path d="M 528 106 L 528 146 L 568 146" fill="none" stroke="#0f766e" stroke-width="2"/><path d="M 548 88 L 548 126 L 588 126" fill="none" stroke="#0f766e" stroke-width="2"/><line x1="502" y1="172" x2="560" y2="114" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 3"/><text x="622" y="168" font-size="10.5" fill="#166534">F</text><text x="495" y="99" font-size="10.5" fill="#166534">E</text><text x="563" y="192" text-anchor="middle" font-size="10.5" fill="#166534">L-shaped — complements</text><text x="346" y="230" font-size="10.5" font-weight="bold" fill="#0d9488">Cue: does the MRS change along the curve?</text><text x="346" y="244" font-size="10.5" fill="#0d9488">constant → substitutes · 0/not defined → complements</text><text x="30" y="298" font-size="12" font-weight="bold" fill="#166534">Shape 3 · Budget intercepts and slope</text><rect x="30" y="312" width="284" height="112" fill="#ffffff" stroke="#0f766e" stroke-width="1.2"/><polygon points="44,408 44,340 200,408" fill="#fef3c7" opacity="0.6"/><line x1="44" y1="408" x2="44" y2="320" stroke="#1c1917" stroke-width="1.4"/><line x1="44" y1="408" x2="306" y2="408" stroke="#1c1917" stroke-width="1.4"/><line x1="44" y1="340" x2="200" y2="408" stroke="#d97706" stroke-width="2.2"/><text x="38" y="344" text-anchor="end" font-size="10.5" fill="#166534">12</text><text x="200" y="421" text-anchor="middle" font-size="10.5" fill="#166534">6</text><text x="50" y="330" font-size="10.5" fill="#166534">E</text><text x="298" y="402" font-size="10.5" fill="#166534">F</text><text x="118" y="356" font-size="10.5" fill="#166534">slope = −2</text><circle cx="148" cy="380" r="4" fill="#ffffff" stroke="#dc2626" stroke-width="2"/><text x="160" y="370" font-size="10.5" fill="#dc2626">(4, 5) costs ₹975</text><text x="30" y="460" font-size="10.5" font-weight="bold" fill="#0d9488">Cue: intercepts = income ÷ own price → 6 and 12;</text><text x="30" y="474" font-size="10.5" fill="#0d9488">slope = −150/75 = −2; (4, 5) costs ₹975 — outside</text><text x="346" y="298" font-size="12" font-weight="bold" fill="#166534">Shape 4 · Does a relabelling keep the order?</text><rect x="346" y="312" width="284" height="112" fill="#ffffff" stroke="#0f766e" stroke-width="1.2"/><text x="455" y="330" text-anchor="middle" font-size="11" font-weight="bold" fill="#d97706">V = 5U + 3</text><rect x="352" y="332" width="60" height="24" rx="5" fill="#fef3c7" stroke="#0f766e" stroke-width="1.4"/><text x="382" y="348.5" text-anchor="middle" font-size="10.5" fill="#166534">U = 16</text><rect x="352" y="360" width="60" height="24" rx="5" fill="#fef3c7" stroke="#0f766e" stroke-width="1.4"/><text x="382" y="376.5" text-anchor="middle" font-size="10.5" fill="#166534">U = 32</text><rect x="352" y="388" width="60" height="24" rx="5" fill="#fef3c7" stroke="#0f766e" stroke-width="1.4"/><text x="382" y="404.5" text-anchor="middle" font-size="10.5" fill="#166534">U = 48</text><line x1="416" y1="344" x2="490" y2="344" stroke="#d97706" stroke-width="1.6"/><polygon points="492,344 484,340.5 484,347.5" fill="#d97706"/><line x1="416" y1="372" x2="490" y2="372" stroke="#d97706" stroke-width="1.6"/><polygon points="492,372 484,368.5 484,375.5" fill="#d97706"/><line x1="416" y1="400" x2="490" y2="400" stroke="#d97706" stroke-width="1.6"/><polygon points="492,400 484,396.5 484,403.5" fill="#d97706"/><rect x="496" y="332" width="70" height="24" rx="5" fill="#ffedd5" stroke="#0f766e" stroke-width="1.4"/><text x="531" y="348.5" text-anchor="middle" font-size="10.5" fill="#166534">V = 83</text><rect x="496" y="360" width="70" height="24" rx="5" fill="#ffedd5" stroke="#0f766e" stroke-width="1.4"/><text x="531" y="376.5" text-anchor="middle" font-size="10.5" fill="#166534">V = 163</text><rect x="496" y="388" width="70" height="24" rx="5" fill="#ffedd5" stroke="#0f766e" stroke-width="1.4"/><text x="531" y="404.5" text-anchor="middle" font-size="10.5" fill="#166534">V = 243</text><text x="346" y="460" font-size="10.5" font-weight="bold" fill="#0d9488">Cue: strictly increasing maps keep every ranking:</text><text x="346" y="474" font-size="10.5" fill="#0d9488">5(16)+3 = 83, 5(32)+3 = 163, 5(48)+3 = 243</text></svg>',
    },
    { kind: 'heading', text: 'What This Chapter Did Not Do' },
    {
      kind: 'para',
      text: 'An anchoring lesson owes you honesty about scope. Everything in this chapter — the axioms, the utility function, the indifference map, the budget set — belongs to the **wanting** side of the consumer\'s problem: what Meera would choose if she could, and what the market permits. Nothing yet combines the two halves into a choice. Bundle B is an affordable bundle, not the best affordable bundle; whether some other point of the budget line reaches a curve above $U = 48$ is a question this chapter has deliberately not asked.',
    },
    {
      kind: 'para',
      text: 'Asking it is the whole business of Chapter 2. There the tangency condition — the marginal rate of substitution set equal to the price ratio, the ordinal descendant of the introductory course\'s rule of equalising marginal utility per rupee — pins down the consumer\'s equilibrium, and sliding the budget line as income and prices move derives the demand curve itself. Notice what that solution runs on: preferences give the curves, prices give the line, and the answer sits where they touch. The toolkit rehearsed here is the machinery of the **choosing** side.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The doorway to Chapter 2',
      text: 'Return to the first figure and ask: among all the points on the budget line, which one lies on the highest indifference curve? You possess every tool needed to understand the question, and the question is the doorway. Chapter 2 walks through it — tangency, the condition $MRS = p_F/p_E$, and the demand curve that falls out.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Introductory Microeconomics', def: 'the Class 11 and 12 register: consumer behaviour through utility, indifference curves and the budget line, closed with the consumer\'s equilibrium.' },
        { term: 'The consumer\'s problem', def: 'choose an affordable bundle weakly preferred to every other: maximise $U(F, E)$ subject to $p_F F + p_E E \\le M$.' },
        { term: 'Total utility', def: 'the utility number attached to a whole bundle in a table; a ranking code, not a quantity.' },
        { term: 'Marginal utility', def: 'the change in total utility from one more unit, $MU_n = TU_n - TU_{n-1}$; the sign and direction of change carry the content.' },
        { term: 'Marginal rate of substitution', def: 'the amount of E surrendered for one more unit of F on one indifference curve; $MRS = MU_F/MU_E$.' },
        { term: 'Indifference map', def: 'the family of indifference curves; higher curves are preferred and no two cross.' },
        { term: 'Budget line', def: 'the bundles costing exactly the income: $p_F F + p_E E = M$, with intercepts $M/p_F$ and $M/p_E$ and slope $-p_F/p_E$.' },
        { term: 'Budget set', def: 'every bundle costing no more than the income — the line and everything beneath it.' },
        { term: 'Perfect substitutes', def: 'goods with a constant MRS, hence straight-line indifference curves; they trade at a fixed rate.' },
        { term: 'Perfect complements', def: 'goods consumed in a fixed proportion, with L-shaped curves kinked at that proportion.' },
        { term: 'Strictly increasing transformation', def: 'a relabelling $V = g(U)$ with $g$ strictly increasing; it preserves every ranking.' },
        { term: 'Consumer\'s equilibrium', def: 'the best affordable bundle; Chapter 2 derives it as a tangency — the doorway this chapter stops at.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Meera has $U = F \\cdot E$, income ₹1,000, prices ₹100 and ₹50. The bundle $(4, 8)$ costs:',
          options: ['₹800', '₹1,000', '₹1,200', '₹600'],
          answer: 0,
          explain: 'Cost is 100 × 4 + 50 × 8 = 400 + 400 = ₹800, affordable with ₹200 unspent. ₹1,000 is the whole income, not this bundle\'s cost; ₹1,200 prices entertainment at ₹100; ₹600 prices food at ₹50.',
        },
        {
          q: 'At $(6, 8)$, for preferences $U = F \\cdot E$, the MRS of food for entertainment is:',
          options: ['4/3', '3/4', '2', '48'],
          answer: 0,
          explain: 'The MRS is $E/F = 8/6 = 4/3$ units of entertainment per unit of food. 3/4 inverts the ratio; 2 is the price ratio, which meets the MRS only at Chapter 2\'s equilibrium; 48 is the utility level, not a rate.',
        },
        {
          q: 'Total utility from cups of tea is 12, 22, 30, 36, 40. The marginal utility of the third cup is:',
          options: ['30', '8', '10', '6'],
          answer: 1,
          explain: 'Marginal utility is the first difference: $MU_3 = 30 - 22 = 8$. 30 is the total at three cups, not the increment; 10 is the second cup\'s; 6 is the fourth\'s.',
        },
        {
          q: 'The transformation $V = 5U + 3$ is applied to utilities 16, 32 and 48. The transformed values and ranking are:',
          options: ['83, 163, 243 — the same ranking as before', '243, 163, 83 — the ranking reverses', '80, 160, 240 — the ranking survives', 'not computable without knowing prices'],
          answer: 0,
          explain: 'The arithmetic gives 83, 163, 243, and 83 < 163 < 243 keeps the order; a strictly increasing map never reverses one. The third option forgets the +3; the fourth confuses the budget line with the utility ranking.',
        },
        {
          q: 'A consumer\'s MRS of F for E is the same at every bundle. The goods are:',
          options: ['perfect complements', 'perfect substitutes', 'ordinary goods with diminishing MRS', 'impossible under the axioms'],
          answer: 1,
          explain: 'A constant MRS means straight, parallel curves: the consumer always surrenders the same E for one more F — perfect substitutes. Complements are the opposite extreme, L-shaped curves with the MRS 0 or not defined on the arms; no axiom is violated.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises',
      sets: [
        {
          level: 'L2',
          questions: [
            {
              q: 'A consumer with $U = F \\cdot E$ has income ₹800, prices ₹100 and ₹50. Rank $(4, 6)$, $(6, 6)$ and $(5, 4)$ by preference and say which are affordable.',
              solution: [
                'Split the task: rank by utility, then test cost against income.',
                'Take utilities: $(4,6)$ gives $4 \\times 6 = 24$; $(6,6)$ gives $36$; $(5,4)$ gives $20$.',
                'So, the preference order is $(6,6)$, then $(4,6)$, then $(5,4)$.',
                'Now, costs: $(4,6)$ costs 400 + 300 = ₹700; $(6,6)$ costs 600 + 300 = ₹900; $(5,4)$ costs 500 + 200 = ₹700.',
                'Check against ₹800: $(6,6)$ is unaffordable, the other two are not.',
                'Hence the best affordable bundle of the three is $(4,6)$.',
              ],
              answer: '(6, 6) preferred but unaffordable at ₹900; best affordable is (4, 6), U = 24.',
            },
            {
              q: 'Total utility from successive units of a good is 10, 19, 27, 34, 40. Compute each marginal utility and describe how total utility behaves.',
              solution: [
                'Take first differences, with the first marginal equal to the first total: $MU_1 = 10$.',
                'Now, $MU_2 = 19 - 10 = 9$, $MU_3 = 27 - 19 = 8$, $MU_4 = 34 - 27 = 7$, $MU_5 = 40 - 34 = 6$.',
                'Check by re-accumulating: 10, 19, 27, 34, 40 — consistent.',
                'So, each marginal is positive and falling: total utility rises at a decreasing rate.',
              ],
              answer: 'MU = 10, 9, 8, 7, 6; total utility rises in ever-smaller steps.',
            },
            {
              q: 'The utilities of three bundles are 12, 18 and 27. Show that $V = U^2$ preserves the ranking and that $W = 100 - U$ reverses it.',
              solution: [
                'Take the ranking under $U$: it is $12 < 18 < 27$, so the 27-bundle is best.',
                'Now apply $V = U^2$: the values are $144$, $324$ and $729$, so $144 < 324 < 729$.',
                'So, squaring is strictly increasing on positive utilities: the order survives.',
                'Now apply $W = 100 - U$: the values are $88$, $82$ and $73$.',
                'Check the best bundle: it now carries the smallest value — the ranking has flipped.',
                'Hence $V$ is admissible and $W$ is not: only strictly increasing maps keep an ordering.',
              ],
              answer: 'V = U² preserves it (144 < 324 < 729); W = 100 − U reverses it (88 > 82 > 73).',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Income is ₹2,400, with $p_F = ₹120$ and $p_E = ₹60$. Compute the budget line\'s intercepts and slope. The price of F then falls to ₹80: compute the new intercepts and slope and describe the geometric change.',
              solution: [
                'Take intercepts: $2400/120 = 20$ and $2400/60 = 40$, with slope $-120/60 = -2$.',
                'Now, after the fall: $2400/80 = 30$; the E-intercept stays $2400/60 = 40$.',
                'So, the new slope is $-80/60 = -4/3$.',
                'Check the geometry: one intercept fixed, the other swinging from 20 to 30 — a pivot about the E-intercept, not a shift.',
                'Hence the line rotates outward; the wedge between the lines is newly affordable.',
              ],
              answer: '(20, 40) with slope −2 becomes (30, 40) with slope −4/3 — a pivot about the fixed E-intercept.',
              figures: [
                {
                  caption: 'The price fall pivots the budget line about the fixed E-intercept (0, 40): the F-intercept swings from 20 to 30, the slope flattens from −2 to −4/3, and the shaded wedge is newly affordable.',
                  svg: '<svg viewBox="0 0 324 240" role="img" aria-label="Budget line pivot: the price of F falls from 120 to 80, the F-intercept moves out from 20 to 30 while the E-intercept stays fixed at 40" style="width:100%;height:auto"><rect x="0" y="0" width="324" height="240" fill="#ffffff"/><polygon points="42,39.6 208.3,196 291.4,196" fill="#fef3c7" opacity="0.6"/><line x1="42" y1="196" x2="306" y2="196" stroke="#1c1917" stroke-width="1.5"/><polygon points="314,196 306,192.5 306,199.5" fill="#1c1917"/><line x1="42" y1="196" x2="42" y2="30" stroke="#1c1917" stroke-width="1.5"/><polygon points="42,22 38,30 46,30" fill="#1c1917"/><line x1="42" y1="39.6" x2="208.3" y2="196" stroke="#d97706" stroke-width="2.2"/><line x1="42" y1="39.6" x2="291.4" y2="196" stroke="#16a34a" stroke-width="2.2"/><text x="48" y="34" font-size="10.5" font-weight="bold" fill="#166534">(0, 40) fixed</text><text x="36" y="44" text-anchor="end" font-size="10.5" fill="#166534">40</text><text x="36" y="200" text-anchor="end" font-size="10.5" fill="#166534">0</text><line x1="208.3" y1="196" x2="208.3" y2="201" stroke="#1c1917" stroke-width="1.4"/><text x="208.3" y="212" text-anchor="middle" font-size="10.5" fill="#166534">20</text><line x1="291.4" y1="196" x2="291.4" y2="201" stroke="#1c1917" stroke-width="1.4"/><text x="291.4" y="212" text-anchor="middle" font-size="10.5" fill="#166534">30</text><text x="50" y="168" font-size="10.5" font-weight="bold" fill="#d97706">old line, slope −2</text><text x="196" y="128" font-size="10.5" font-weight="bold" fill="#16a34a">new line, slope −4/3</text><text x="216" y="190" font-size="10.5" font-style="italic" fill="#166534">gained</text><text x="160" y="228" text-anchor="middle" font-size="10.5" fill="#166534">F (units)</text><text transform="rotate(-90 16 110)" x="16" y="110" text-anchor="middle" font-size="10.5" fill="#166534">E (units)</text></svg>',
                },
              ],
            },
            {
              q: 'Consumer A\'s MRS of pens for notebooks is 1.5 at every bundle. Consumer B\'s utility is $U = \\min(2F, E)$. Classify each consumer\'s goods and describe the curves.',
              solution: [
                'Take consumer A: a constant MRS of 1.5 means straight-line indifference curves of slope $-1.5$.',
                'So, A\'s goods are perfect substitutes — one pen always stands in for 1.5 notebooks.',
                'Now consumer B: $\\min(2F, E)$ rises only when both arguments rise, so extra of one good alone adds nothing.',
                'So, B\'s curves are L-shaped with the kink where $2F = E$, the MRS 0 or not defined on the arms.',
                'Hence A substitutes and B complements, in the fixed ratio two to one of F to E.',
              ],
              answer: 'A: perfect substitutes, straight lines of slope −1.5; B: perfect complements, L-shapes kinked at E = 2F.',
            },
            {
              q: 'With $U = F \\cdot E$, income ₹600 and prices ₹100 and ₹50, test $(2, 6)$, $(3, 6)$ and $(4, 6)$ against the budget line, give each utility, and confirm that $V = 2U$ preserves the ranking.',
              solution: [
                'Split the work: the line is $100F + 50E = 600$, intercepts $600/100 = 6$ and $600/50 = 12$, slope $-2$.',
                'Now, costs: $(2,6)$ costs 200 + 300 = ₹500, inside; $(3,6)$ costs 300 + 300 = ₹600, on the line; $(4,6)$ costs 400 + 300 = ₹700, outside.',
                'So, utilities: $12$, $18$ and $24$ — the ranking is $(4,6)$, $(3,6)$, $(2,6)$.',
                'Take $V = 2U$: the values are 24, 36, 48, so $24 < 36 < 48$ — the same order.',
                'Check: multiplying by 2 is strictly increasing, so every ranking statement survives.',
                'Hence $(3,6)$ is the best affordable bundle of the three.',
              ],
              answer: '(2, 6) inside, U = 12; (3, 6) on the line, U = 18; (4, 6) outside, U = 24; V = 2U gives 24 < 36 < 48 — the same ranking.',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter1: Chapter = {
  number: 1,
  slug: 'preferences-and-utility',
  title: 'Preferences and Utility',
  summary:
    'The preference axioms — completeness, transitivity, more-is-better — read as the consumer’s grammar; utility as an ordinal honesty, not a measuring stick; the indifference-curve geometry with its slope’s meaning; and the budget line’s arithmetic.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5],
}
