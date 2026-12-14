import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Economics — Chapter 10: Trade and the Doorway
 *
 * LESSONS WRITTEN: 10.1 The Comparative Logic, 10.2 The Exchange-Rate Idea, 10.3 Globalisation\u2019s Register, 10.4 The Shelf\u2019s Doorway Map
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'fecon-the-comparative-logic',
  number: '10.1',
  title: 'The Comparative Logic',
  concepts: [
    'absolute advantage',
    'comparative advantage',
    'opportunity cost per good',
    'specialization and trade',
    'gains from trade',
    'terms of trade',
    'the three-step method',
  ],
  objectives: [
    'Compute the opportunity cost of each good for each of two producers from one day of output.',
    'Identify each producer\'s comparative advantage and explain why absolute advantage does not decide it.',
    'Build the before-and-after table of self-sufficiency versus specialization and read off the gains in both goods.',
    'State the three-step method and the band of rates at which both sides gain from trade.',
    'Explain why total gains from trade are compatible with losers inside a trading pair.',
  ],
  prerequisites: ['fecon-interdependence-and-the-gains', 'fecon-opportunity-cost-arithmetic'],
  blocks: [
    {
      kind: 'para',
      text: 'Every door opened in this book has led through the same passage: people want more than their resources can make, so every choice pays a price in forgone alternatives. The final door is trade itself. Why should two people — or two countries — bother to exchange when each could simply make everything alone? Economics answers with the comparative logic: trade pays not because somebody is the best at something, but because different people give up different amounts to make the same thing. The earlier lesson on interdependence argued that specializing and exchanging beat solitary self-sufficiency; this one supplies the arithmetic that decides who should specialize in what. The whole logic is worked out below with two producers, two goods, one day of labour, and divisions you already own.',
    },
    { kind: 'heading', text: 'Two Producers, Two Goods, One Day' },
    {
      kind: 'para',
      text: 'Meet the cast. A baker runs the bakery on the corner; a brewer runs the brew-house next door. Both can bake bread and both can brew, but not equally well, and everything below follows from how unequally. Fix the only input at one day of labour and take the outputs as assumed values: the baker, spending her whole day at the oven, makes 30 loaves; spending it at the kettle, she makes 15 litres of brew. The brewer, with his whole day, manages 10 loaves or 20 litres. Either producer may also split the day between the two crafts, and any fraction of a day yields that fraction of the full-day output — half a day of baking gives the baker exactly 15 loaves. The table below records the two full-day possibilities.',
    },
    {
      kind: 'table',
      caption: 'One day of labour, two ways to spend it (assumed outputs)',
      head: ['Producer', 'Loaves in a full day', 'Brew in a full day (litres)'],
      rows: [
        ['Baker', '30', '15'],
        ['Brewer', '10', '20'],
      ],
    },
    {
      kind: 'para',
      text: 'The tool this lesson needs is already in your kit. The opportunity cost of a good is the alternative given up to get it, and the earlier arithmetic lesson computed it as output forgone divided by output gained. What is new is the use we put the number to. Standing alone, an opportunity cost describes a single chooser. Written side by side, two opportunity costs become a comparison, and that comparison — not anyone\'s talent — decides who should make what. The derivation below prices every unit on the two menus.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Absolute Advantage',
      text: 'A producer is said to have an absolute advantage in a good when, with the same input, she can make more of that good than the other producer can. Thus, the baker has the absolute advantage in loaves because her day yields $30 > 10$ loaves, and the brewer has it in brew because his day yields $20 > 15$ litres.',
    },
    {
      kind: 'para',
      text: 'For example, the absolute advantages of the cast read straight off the table above, and the pattern is worth a moment\'s notice:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'the baker is the better baker — 30 loaves against 10 — so the absolute advantage in loaves belongs to her;',
        'the brewer is the better brewer — 20 litres against 15 — so the absolute advantage in brew belongs to him;',
        'in this cast each producer dominates one craft, which makes trade look easy to justify; the harder case, where one side dominates both crafts, is confronted a few paragraphs below.',
      ],
    },
    {
      kind: 'derivation',
      title: 'The Price Of Every Unit On Both Menus',
      statement: 'Derive the opportunity cost of one loaf and one litre for each producer from the full-day outputs.',
      steps: [
        {
          label: 'Set the baker\'s internal trade-off',
          formula: '30 \\text{ loaves} = 15 \\text{ litres}',
          explanation: 'One day of the baker\'s labour can become either 30 loaves or 15 litres, so those two bundles exchange against each other inside her day.',
        },
        {
          label: 'Divide to price one loaf of hers',
          formula: '\\frac{15}{30} = 0.5',
          explanation: 'The whole day of baking is worth 15 litres of brew, so each single loaf carries one thirtieth of that: 0.5 litres forgone.',
        },
        {
          label: 'Divide to price one litre of hers',
          formula: '\\frac{30}{15} = 2',
          explanation: 'Each litre of brew carries the loaves she could have baked instead, and 30 loaves spread across 15 litres is 2 loaves a litre.',
        },
        {
          label: 'Repeat for the brewer',
          formula: '\\frac{20}{10} = 2 \\quad \\text{and} \\quad \\frac{10}{20} = 0.5',
          explanation: 'His loaf costs 20 litres divided by 10 loaves, which is 2 litres; his litre costs 10 loaves divided by 20 litres, which is half a loaf.',
        },
      ],
      result:
        'The baker\'s loaf costs $0.5$ litres of brew and her litre costs $2$ loaves; the brewer\'s loaf costs $2$ litres and his litre costs $0.5$ loaves.',
    },
    {
      kind: 'figure',
      caption:
        'The four opportunity costs of the bakery pair, arranged one column per good. In each column the amber cell marks the lower cost: a loaf costs the baker 0.5 litres but the brewer 2 litres, while a litre costs the brewer only 0.5 loaves but the baker 2 loaves. The low-cost producer of each good holds the comparative advantage in it: the baker bakes, the brewer brews.',
      svg: '<svg viewBox="0 0 680 340" width="100%" role="img" aria-label="Opportunity cost table for the baker and the brewer, with the lower cost in each column highlighted"><g font-family="sans-serif"><text x="340" y="28" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">What one unit costs each producer</text><rect x="170" y="48" width="160" height="44" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><text x="250" y="75" text-anchor="middle" font-size="12.5" font-weight="600" fill="#334155">Cost of 1 loaf</text><rect x="330" y="48" width="180" height="44" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><text x="420" y="75" text-anchor="middle" font-size="12.5" font-weight="600" fill="#334155">Cost of 1 litre of brew</text><rect x="20" y="98" width="150" height="80" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><text x="95" y="143" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">Baker</text><rect x="20" y="178" width="150" height="80" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><text x="95" y="223" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">Brewer</text><rect x="170" y="98" width="160" height="80" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2.5"/><text x="250" y="132" text-anchor="middle" font-size="16" font-weight="600" fill="#1e293b">0.5 L of brew</text><text x="250" y="154" text-anchor="middle" font-size="11" fill="#7c3aed">lowest cost — bakes</text><rect x="330" y="98" width="180" height="80" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><text x="420" y="143" text-anchor="middle" font-size="16" font-weight="600" fill="#1e293b">2 loaves</text><rect x="170" y="178" width="160" height="80" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><text x="250" y="223" text-anchor="middle" font-size="16" font-weight="600" fill="#1e293b">2 L of brew</text><rect x="330" y="178" width="180" height="80" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2.5"/><text x="420" y="212" text-anchor="middle" font-size="16" font-weight="600" fill="#1e293b">0.5 loaves</text><text x="420" y="234" text-anchor="middle" font-size="11" fill="#7c3aed">lowest cost — brews</text><rect x="170" y="276" width="26" height="18" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/><text x="204" y="290" font-size="11.5" fill="#1e293b">amber cell = lower opportunity cost = comparative advantage</text></g></svg>',
    },
    {
      kind: 'para',
      text: 'The table-figure above arranges the four costs into columns, one column per good, and highlights the cheaper producer in each. A loaf is cheapest from the baker; a litre is cheapest from the brewer. Notice what is being compared: not loaves against litres, but the litres forgone per loaf and the loaves forgone per litre. That column-wise comparison has a name, and it is the name this closing chapter exists to teach.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Comparative Advantage',
      text: 'A producer is said to have a comparative advantage in a good when her opportunity cost of that good is lower than the other producer\'s. Thus, the baker has the comparative advantage in loaves because $0.5 < 2$ litres a loaf, and the brewer has it in brew because $0.5 < 2$ loaves a litre.',
    },
    {
      kind: 'para',
      text: 'For example, here is the whole of Step 2 of the method this lesson will formalise, worked in one breath:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'in loaves, compare litres forgone — the baker gives up 0.5 litres a loaf against the brewer\'s 2, so the comparative advantage in loaves is hers;',
        'in brew, compare loaves forgone — the brewer gives up 0.5 loaves a litre against the baker\'s 2, so the comparative advantage in brew is his;',
        'notice the shape of the argument: nothing was said about who bakes more loaves — only about who gives up less brew to bake one.',
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'Absolute advantage', def: 'the ability to make more of a good than another producer can with the same input, such as the same one day of labour.' },
        { term: 'Comparative advantage', def: 'holding the lower opportunity cost of a good among two producers; the low-cost producer of a good holds the comparative advantage in it.' },
        { term: 'Opportunity cost (recap)', def: 'the value of the best alternative given up to obtain something; here, the units of the other good forgone to make one unit of a good.' },
        { term: 'Specialization', def: 'concentrating a producer\'s labour on the good in which she holds the comparative advantage, and obtaining the other good by trade.' },
      ],
    },
    { kind: 'heading', text: 'The Surprise: Better At Everything, Yet Still Worth Trading' },
    {
      kind: 'para',
      text: 'As the cast stands, each producer absolutely dominates one craft, so the gains from trading look unsurprising. The famous objection to comparative advantage is bolder. What if one side were better at BOTH goods — better baker and better brewer in a single person? Surely then the weaker side has nothing to offer, trade collapses into charity, and the strong side should simply make everything. Comparative advantage answers no, and the answer deserves to be watched in numbers rather than believed on trust.',
    },
    {
      kind: 'para',
      text: 'So change one thing. Suppose the baker installs a bigger kettle (take this as an assumed improvement) and doubles her brewing: her day becomes 30 loaves or 30 litres. Against the brewer\'s 10 loaves and 20 litres, she now beats him at everything she turns her hand to. The worked example below asks whether any reason to trade survives the upgrade.',
    },
    {
      kind: 'example',
      title: 'The baker doubles her brewing (assumed) — does a reason to trade survive?',
      steps: [
        'Set the new menus: the baker makes 30 loaves or 30 litres a day, while the brewer still makes 10 loaves or 20 litres.',
        'Check absolute advantage: the baker now wins both goods, since $30 > 10$ loaves and $30 > 20$ litres.',
        'Recompute her prices: a loaf costs $\\frac{30}{30} = 1$ litre, and a litre costs $\\frac{30}{30} = 1$ loaf.',
        'Keep his prices unchanged: his loaf still costs $\\frac{20}{10} = 2$ litres, and his litre still costs $\\frac{10}{20} = 0.5$ loaves.',
        'Compare column by column: $1 < 2$ litres a loaf, so she is still the low-cost baker; $0.5 < 1$ loaf a litre, so he is still the low-cost brewer.',
        'Hence the comparative advantages survive her upgrade — baker in loaves, brewer in brew — and any loaf trade at a rate strictly between 1 and 2 litres still pays both parties.',
      ],
      answer: 'Even better at both goods, the baker keeps the comparative advantage in loaves and the brewer in brew, so trade still pays.',
    },
    {
      kind: 'para',
      text: 'That is the surprise in one line: absolute advantage in everything did not purchase comparative advantage in everything. The reason is arithmetic, not sentiment. When the baker bakes, a loaf costs her one forgone litre; when the brewer bakes his own, it costs him two. Every loaf moved from the brewer\'s oven to the baker\'s releases brew into the pair\'s day, because the baker is the one who gives up less of it. Differences in what people give up — not differences in who is best — are the fuel of trade.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Ricardo, 1817',
      text: 'The logic is associated with the English economist David Ricardo, who set it out in his 1817 Principles of Political Economy and Taxation, using England and Portugal trading cloth and wine. Every modern rewrite — bakers and brewers, fishermen and farmers — repeats his finding: what decides whether trade pays is never who is best, but who gives up least. For that reason the result is often called the Ricardian logic of comparative advantage.',
    },
    { kind: 'heading', text: 'The Gains, Computed' },
    {
      kind: 'para',
      text: 'Claims about gains need a baseline, so let the pair first live self-sufficiently: each producer makes both goods and nobody trades. For definiteness take half-day splits — the unremarkable choice of a producer who wants a little of both — knowing that any other no-trade split would serve the comparison equally well. Half a day yields half the full-day output, so the arithmetic is one division per craft.',
    },
    {
      kind: 'para',
      text: 'The baker\'s half-day gives her 15 loaves and 7.5 litres; the brewer\'s gives him 5 loaves and 10 litres. Nothing in this baseline is wasteful or foolish — it is simply what the pair holds when each works alone behind their own door. Together they have 20 loaves and 17.5 litres of brew, and those two numbers are the mark to beat.',
    },
    {
      kind: 'derivation',
      title: 'The Gains From Specializing',
      statement: 'Derive how much more of both goods the pair can hold after one day when each specializes according to comparative advantage, starting from the half-day baseline.',
      steps: [
        {
          label: 'Take the baseline loaves',
          formula: '15 + 5 = 20 \\text{ loaves}',
          explanation: 'Each producer spends half a day baking: the baker makes 15 loaves and the brewer 5, so the pair holds 20 loaves.',
        },
        {
          label: 'Take the baseline brew',
          formula: '7.5 + 10 = 17.5 \\text{ litres}',
          explanation: 'The other half-days go to brewing: 7.5 litres from the baker and 10 from the brewer, so the pair holds 17.5 litres.',
        },
        {
          label: 'Specialize by comparative advantage',
          formula: '30 \\text{ loaves} + 20 \\text{ litres}',
          explanation: 'The baker, the low-cost loaf maker, spends her whole day baking and makes 30 loaves; the brewer, the low-cost litre maker, spends his whole day brewing and makes 20 litres.',
        },
        {
          label: 'Compare bundle against bundle',
          formula: '30 - 20 = 10 \\quad \\text{and} \\quad 20 - 17.5 = 2.5',
          explanation: 'Loaves rise from 20 to 30 and brew rises from 17.5 to 20 litres, so the very same single day now yields 10 more loaves and 2.5 more litres.',
        },
      ],
      result:
        'Specialization lifts the pair\'s day from 20 loaves and 17.5 litres to 30 loaves and 20 litres — more of both goods, from the same labour.',
    },
    {
      kind: 'table',
      caption: 'The pair\'s day, before and after specializing (every number derived above)',
      head: ['Who', 'Loaves', 'Brew (litres)'],
      rows: [
        ['Baker, self-sufficient (half a day on each craft)', '15', '7.5'],
        ['Brewer, self-sufficient (half a day on each craft)', '5', '10'],
        ['Pair, self-sufficient', '20', '17.5'],
        ['Baker, specialized', '30', '0'],
        ['Brewer, specialized', '0', '20'],
        ['Pair, specialized', '30', '20'],
        ['Gain to the pair', '+10', '+2.5'],
      ],
    },
    {
      kind: 'figure',
      caption:
        'The gains from trade as bars. Left panel: the pair holds 20 loaves under half-day self-sufficiency and 30 under specialization. Right panel: brew rises from 17.5 litres to 20. The marked gains — 10 loaves and 2.5 litres — come from the same single day of labour, because each producer now spends it where the pair gives up least.',
      svg: '<svg viewBox="0 0 680 360" width="100%" role="img" aria-label="Bar chart of pair totals before and after specialization for loaves and brew"><g font-family="sans-serif"><text x="340" y="24" text-anchor="middle" font-size="13.5" font-weight="600" fill="#1e293b">One day for the pair: self-sufficiency versus specialization</text><text x="200" y="46" text-anchor="middle" font-size="12.5" font-weight="600" fill="#334155">Loaves per day, pair total</text><line x1="70" y1="60" x2="70" y2="292" stroke="#1e293b" stroke-width="1.6"/><line x1="70" y1="290" x2="330" y2="290" stroke="#1e293b" stroke-width="1.6"/><line x1="70" y1="220" x2="330" y2="220" stroke="#94a3b8" stroke-width="1.2"/><line x1="70" y1="150" x2="330" y2="150" stroke="#94a3b8" stroke-width="1.2"/><line x1="70" y1="80" x2="330" y2="80" stroke="#94a3b8" stroke-width="1.2"/><text x="62" y="294" text-anchor="end" font-size="10.5" fill="#64748b">0</text><text x="62" y="224" text-anchor="end" font-size="10.5" fill="#64748b">10</text><text x="62" y="154" text-anchor="end" font-size="10.5" fill="#64748b">20</text><text x="62" y="84" text-anchor="end" font-size="10.5" fill="#64748b">30</text><text transform="rotate(-90 34 185)" x="34" y="185" text-anchor="middle" font-size="11" fill="#64748b">loaves</text><rect x="95" y="150" width="60" height="140" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><text x="125" y="142" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">20</text><text x="125" y="308" text-anchor="middle" font-size="11" fill="#1e293b">self-sufficient</text><rect x="185" y="80" width="60" height="210" fill="#2563eb" stroke="#2563eb" stroke-width="1.6"/><text x="215" y="72" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">30</text><text x="215" y="308" text-anchor="middle" font-size="11" fill="#1e293b">specialized</text><line x1="160" y1="150" x2="250" y2="150" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="248" y1="146" x2="248" y2="88" stroke="#7c3aed" stroke-width="1.6"/><polygon points="243,92 253,92 248,80" fill="#7c3aed"/><text x="258" y="112" font-size="12" font-weight="600" fill="#7c3aed">+10 loaves</text><text x="500" y="46" text-anchor="middle" font-size="12.5" font-weight="600" fill="#334155">Brew per day in litres, pair total</text><line x1="370" y1="60" x2="370" y2="292" stroke="#1e293b" stroke-width="1.6"/><line x1="370" y1="290" x2="630" y2="290" stroke="#1e293b" stroke-width="1.6"/><line x1="370" y1="220" x2="630" y2="220" stroke="#94a3b8" stroke-width="1.2"/><line x1="370" y1="150" x2="630" y2="150" stroke="#94a3b8" stroke-width="1.2"/><text x="362" y="294" text-anchor="end" font-size="10.5" fill="#64748b">0</text><text x="362" y="224" text-anchor="end" font-size="10.5" fill="#64748b">10</text><text x="362" y="154" text-anchor="end" font-size="10.5" fill="#64748b">20</text><text transform="rotate(-90 336 185)" x="336" y="185" text-anchor="middle" font-size="11" fill="#64748b">litres</text><rect x="395" y="167.5" width="60" height="122.5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><text x="425" y="159" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">17.5</text><text x="425" y="308" text-anchor="middle" font-size="11" fill="#1e293b">self-sufficient</text><rect x="485" y="150" width="60" height="140" fill="#2563eb" stroke="#2563eb" stroke-width="1.6"/><text x="515" y="142" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">20</text><text x="515" y="308" text-anchor="middle" font-size="11" fill="#1e293b">specialized</text><line x1="460" y1="167.5" x2="550" y2="167.5" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="548" y1="164" x2="548" y2="153" stroke="#7c3aed" stroke-width="1.6"/><polygon points="544,156 552,156 548,148" fill="#7c3aed"/><text x="556" y="158" font-size="12" font-weight="600" fill="#7c3aed">+2.5 litres</text></g></svg>',
    },
    {
      kind: 'para',
      text: 'Read the table and the bar figure above carefully, because two honest observations hide inside the good news. First, the pair gains only because each abandoned a craft: the brewer\'s little baking industry and the baker\'s little brewing industry both closed. Second, production and consumption are now different questions — the pair produces 30 loaves and 20 litres, but who eats what depends on a trade between them. The next example settles that trade.',
    },
    {
      kind: 'example',
      title: 'A trade at one litre a loaf — does everyone end ahead?',
      steps: [
        'Take the specialization outputs as opening stocks: the baker holds 30 loaves, the brewer holds 20 litres.',
        'Choose a rate strictly between the two opportunity costs of a loaf: 1 litre per loaf, which lies between her 0.5 and his 2 litres.',
        'Let the baker send 8 loaves across the yard in exchange for 8 litres of brew.',
        'Settle her bundle: $30 - 8 = 22$ loaves kept and 8 litres received, against a self-sufficient 15 loaves and 7.5 litres.',
        'Settle his bundle: $20 - 8 = 12$ litres kept and 8 loaves received, against a self-sufficient 5 loaves and 10 litres.',
        'Hence both consume strictly more of both goods: she gains 7 loaves and 0.5 litres, he gains 3 loaves and 2 litres.',
      ],
      answer: 'Trading 8 loaves for 8 litres leaves the baker consuming 22 loaves and 8 litres and the brewer 8 loaves and 12 litres — both ahead of self-sufficiency in both goods.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Self-sufficiency', def: 'producing both goods for one\'s own use without trading; the no-trade baseline against which gains from trade are measured.' },
        { term: 'Gains from trade', def: 'the extra goods a pair or an economy enjoys after specializing and trading, compared with its self-sufficient bundle.' },
        { term: 'Terms of trade', def: 'the rate at which the two goods exchange; both sides gain at any rate strictly between their two opportunity costs.' },
        { term: 'Adjustment cost', def: 'the real cost borne by people in an industry that shrinks because of trade, such as retraining, relocating, or a spell without income.' },
      ],
    },
    { kind: 'heading', text: 'The Three-Step Method: The Exam Skill' },
    {
      kind: 'para',
      text: 'Examiners return to this scene endlessly, and always in the same costume: two producers, two goods, and a question asking who should specialize, or at which rates both gain, or both. The question looks like a new story every time; the solution is always the same three moves, and writing them in order is worth marks even when the final line slips. Here is the method as a fixed procedure.',
    },
    {
      kind: 'para',
      text: 'Why insist on a procedure? Because the scene disguises itself. An exam-style question may dress the same logic as fishermen and boats, farmers and orchards, or two countries and two crops — the disguise changes the nouns, never the moves. Treat every such question as the bakery in costume, and the marks follow the method.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'compute the opportunity cost of each good for each producer — output forgone divided by output gained, four numbers in a two-producer, two-good scene;',
        'in each good, award the comparative advantage to the producer with the LOWER opportunity cost — a comparison of costs, not a talent show;',
        'let each producer specialize in the good where they hold the comparative advantage, and trade at any rate strictly between the two opportunity costs — both sides gain at every such rate.',
      ],
    },
    {
      kind: 'para',
      text: 'Step 1 is the engine, and its two formulas belong on your revision card. The first prices a unit of any good from the day\'s outputs. The second states the band inside which a trade rate benefits both parties — and the derivation after it shows why the band\'s endpoints are excluded and why the rate only divides, never enlarges, the surplus.',
    },
    {
      kind: 'formula',
      name: 'Opportunity cost of one unit',
      latex: '\\text{cost of one } X = \\frac{\\text{units of } Y \\text{ forgone}}{\\text{units of } X \\text{ gained}}',
      note: 'compute it for every producer and every good before saying anything about specialization.',
    },
    {
      kind: 'formula',
      name: 'The band of mutually beneficial rates',
      latex: 'c_{\\text{low}} < p < c_{\\text{high}}',
      note: 'a trade price p, in units of the other good, benefits both sides only when it lies strictly between the two opportunity costs c of that good.',
    },
    {
      kind: 'derivation',
      title: 'Why Both Gain At Every Rate Inside The Band',
      statement: 'Show that any rate strictly between the two opportunity costs enriches both parties on every unit traded, and that the rate only splits the surplus.',
      steps: [
        {
          label: 'Name the two costs and the rate',
          formula: '0.5 < r < 2 \\text{ litres a loaf}',
          explanation: 'Her loaf costs the baker 0.5 litres, his costs the brewer 2 litres, and r litres a loaf is any rate the two might agree on between those bounds.',
        },
        {
          label: 'Measure her surplus on one loaf',
          formula: 'r - 0.5',
          explanation: 'Selling a loaf brings the baker r litres while baking it cost her only 0.5 litres, so she clears r minus 0.5 litres on every loaf sold.',
        },
        {
          label: 'Measure his surplus on the same loaf',
          formula: '2 - r',
          explanation: 'Buying a loaf costs the brewer r litres while baking it himself would cost 2 litres, so he keeps 2 minus r litres on every loaf bought.',
        },
        {
          label: 'Add the two surpluses',
          formula: '(r - 0.5) + (2 - r) = 1.5',
          explanation: 'The r terms cancel: whatever the rate inside the band, each loaf traded creates 1.5 litres of surplus for the pair, and the rate only decides how it is shared.',
        },
      ],
      result:
        'At any $r$ with $0.5 < r < 2$, both gain on every unit traded; a rate near 0.5 favours the brewer, a rate near 2 favours the baker, and the total surplus is always the gap between the two costs.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The Exam-Style Ask',
      text: 'Exam-style versions of this scene ask for three deliverables: the four opportunity costs, the comparative advantage of each producer, and the range of rates at which trade benefits both. Write Step 1 in full even if the question only seems to ask Step 2 — the arithmetic carries the method marks — and never answer a comparative-advantage question with an absolute-advantage fact.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two Classic Slips',
      text: 'First slip: "she bakes more, so she has the comparative advantage in loaves." Baking more is the absolute advantage, and the two can point to different producers — always compare opportunity costs. Second slip: including an endpoint in the band. At exactly 0.5 litres a loaf the baker gains nothing, and at exactly 2 litres the brewer gains nothing; the rate must lie strictly between.',
    },
    { kind: 'heading', text: 'Why The Logic Scales To Countries' },
    {
      kind: 'para',
      text: 'Nothing in the argument mentioned ovens. It mentioned outputs per day and opportunity costs, and countries have both: different climates, soils, machines and skills are, in the end, different menus of full-day outputs. A country\'s opportunity cost of a good is the domestic production it gives up to make it — the same division the baker did with her single day, done with a nation\'s resources. The three-step method therefore scales without modification: price both goods for both countries, award each good to the lower-cost country, and expect trade at a rate between the two costs.',
    },
    {
      kind: 'para',
      text: 'One invented number makes the scale concrete. Suppose (assumed values) a country\'s year of resources could build 100 cars or grow 1,000 tonnes of tea. A car then costs 10 tonnes of tea, exactly as the baker\'s loaf cost 0.5 litres. If a partner country\'s car costs it 20 tonnes of tea, the first country is the low-cost car builder whatever else is true of it — richer, poorer, larger, smaller. The comparison of two divisions is all the logic needs, which is why it carries from a bakery yard to world trade without a single new assumption.',
    },
    {
      kind: 'para',
      text: 'The band also explains a quiet feature of world trade: wherever inside the band the world price settles, BOTH countries gain per unit traded, exactly as the surplus derivation showed for the yard. A price near one country\'s cost leaves most of the surplus on the other side\'s table, and bargaining power, market size and trade agreements all push the price around inside the band — but no price inside it turns a gain into a loss. That is why economists read voluntary trade at market prices as evidence of gains on both sides, and why the price itself is so often fought over.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The Doorway In One Sentence',
      text: 'Trade pays not because some country is best at something, but because countries — like the baker and the brewer — give up different amounts of other goods to make the same thing; any price between what each gives up leaves both ahead on every unit traded.',
    },
    { kind: 'heading', text: 'The Honest Part: Gains Have Losers Inside' },
    {
      kind: 'para',
      text: 'The totals in the before-and-after table are totals for the pair, and totals hide distributions. Recall the two industries that closed when the pair specialized: the brewer stopped baking and the baker stopped brewing. Scale that up honestly: when a country opens to trade along its comparative advantages, the domestic industry facing the cheaper import shrinks — its firms lose orders and its workers lose jobs. Comparative advantage does NOT say that trade is free of losers. It says the winners gain more than the losers lose, so the pair as a whole comes out ahead.',
    },
    {
      kind: 'para',
      text: 'The gap between "the nation gains" and "everyone in it gains" has a name: the adjustment question. Turning a displaced baker into a brewery hand takes time, retraining and a stretch of lost income, and a town built around the losing industry loses more than wages. Whether the gains are shared, the losers supported, or the door shut again — those are policy choices with real costs either way. This book names the question and stops there: the deep treatment of trade policy belongs to International Economics, the next door down the shelf.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Total Gains, Local Losses',
      text: 'Both sentences are true at once: the pair produced 10 more loaves and 2.5 more litres, AND the brewer\'s baking industry closed. Holding the total and the distribution together — rather than choosing between them — is the honest reading of comparative advantage.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'In the bakery pair, what does one litre of brew cost the baker?',
          options: ['0.5 loaves', '2 loaves', '15 loaves', '0.5 litres'],
          answer: 1,
          explain:
            'Her whole day is 30 loaves or 15 litres, so each litre costs 30 divided by 15, which is 2 loaves. 0.5 loaves is the brewer\'s cost of a litre; 15 loaves is a full day of baking, not a cost per litre; and 0.5 litres is the baker\'s cost of a loaf, the comparison the other way round.',
        },
        {
          q: 'Who holds the comparative advantage in loaves, and why?',
          options: [
            'The baker, because a loaf costs her only 0.5 litres of brew',
            'The brewer, because he bakes fewer loaves',
            'The baker, because she bakes more loaves',
            'Neither, because both are able to bake',
          ],
          answer: 0,
          explain:
            'Comparative advantage means the lower opportunity cost, and the baker\'s 0.5 litres a loaf beats the brewer\'s 2 litres. Option B confuses a small output with a low cost; option C states the absolute advantage, a different concept; option D fails because their opportunity costs differ, so one of them must be the low-cost baker.',
        },
        {
          q: 'The pair trades loaves for brew. At which rate do BOTH gain?',
          options: ['0.5 litres per loaf', '1 litre per loaf', '2 litres per loaf', '3 litres per loaf'],
          answer: 1,
          explain:
            'The rate must lie strictly between the baker\'s 0.5 and the brewer\'s 2 litres a loaf, and only 1 litre sits inside that band. At 0.5 the baker gains nothing on a loaf she could have drunk instead; at 2 the brewer gains nothing against baking for himself; at 3 he would pay more than his own cost of 2 litres and would refuse.',
        },
        {
          q: 'Suppose the baker doubles her brewing to 30 litres a day (30 loaves or 30 litres, assumed), while the brewer stays at 10 loaves or 20 litres. Who now holds the comparative advantage in brew?',
          options: [
            'The baker, because she now brews more litres than he does',
            'The brewer, because his litre still costs only 0.5 loaves',
            'Both equally, because both brew well',
            'Neither, because the baker is better at everything',
          ],
          answer: 1,
          explain:
            'The baker\'s litre now costs her 30 divided by 30, which is 1 loaf, while the brewer\'s litre still costs him 0.5 loaves — the lower cost stays his. Option A is the absolute-advantage trap; option C ignores that only one of two unequal costs can be the lower; option D confuses being better at everything with having no reason to trade.',
        },
        {
          q: 'With half-day splits the pair makes 20 loaves and 17.5 litres a day. Which outcome can specialization reach AND gives more of BOTH goods?',
          options: [
            '30 loaves and 20 litres',
            '25 loaves and 16 litres',
            '20 loaves and 20 litres',
            '32 loaves and 22 litres',
          ],
          answer: 0,
          explain:
            'Full specialization gives 30 loaves from the baker and 20 litres from the brewer, beating 20 and 17.5 in both goods. 25 loaves and 16 litres sacrifices brew; 20 loaves and 20 litres adds no loaves at all; and 32 loaves and 22 litres lies beyond what the pair\'s single day of labour can produce under any split.',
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
              q: 'A weaver can make 12 shawls or 6 baskets a day; her neighbour can make 4 shawls or 8 baskets (assumed outputs). Compute all four opportunity costs and name each producer\'s comparative advantage.',
              solution: [
                'Split each producer\'s day into its two uses, and divide forgone output by gained output for each good.',
                'Take the weaver: a shawl costs $\\frac{6}{12} = 0.5$ basket, and a basket costs $\\frac{12}{6} = 2$ shawls.',
                'Take the neighbour: a shawl costs $\\frac{8}{4} = 2$ baskets, and a basket costs $\\frac{4}{8} = 0.5$ shawl.',
                'Compare column by column: $0.5 < 2$ baskets a shawl, so the weaver is the low-cost shawl maker; $0.5 < 2$ shawls a basket, so the neighbour is the low-cost basket maker.',
                'Hence the weaver holds the comparative advantage in shawls and the neighbour in baskets, whatever their raw outputs.',
              ],
              answer: 'Weaver — shawl costs 0.5 basket, basket costs 2 shawls; neighbour — shawl costs 2 baskets, basket costs 0.5 shawl: weaver in shawls, neighbour in baskets.',
              figures: [
                {
                  caption: 'The four opportunity costs of the weaver and the neighbour, with the lower cost in each column highlighted: the weaver is the low-cost shawl maker, the neighbour the low-cost basket maker.',
                  svg: '<svg viewBox="0 0 340 230" width="100%" role="img" aria-label="Opportunity cost table for the weaver and the neighbour with lower costs highlighted"><g font-family="sans-serif"><text x="170" y="20" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">What one unit costs each producer</text><rect x="90" y="32" width="105" height="30" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/><text x="142" y="51" text-anchor="middle" font-size="10.8" font-weight="600" fill="#334155">Cost of 1 shawl</text><rect x="195" y="32" width="110" height="30" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/><text x="250" y="51" text-anchor="middle" font-size="10.8" font-weight="600" fill="#334155">Cost of 1 basket</text><rect x="15" y="66" width="75" height="55" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/><text x="52" y="98" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">Weaver</text><rect x="15" y="121" width="75" height="55" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/><text x="52" y="153" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">Neighbour</text><rect x="90" y="66" width="105" height="55" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2.2"/><text x="142" y="98" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">0.5 basket</text><rect x="195" y="66" width="110" height="55" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/><text x="250" y="98" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">2 shawls</text><rect x="90" y="121" width="105" height="55" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/><text x="142" y="153" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">2 baskets</text><rect x="195" y="121" width="110" height="55" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2.2"/><text x="250" y="153" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">0.5 shawl</text><rect x="90" y="188" width="20" height="14" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/><text x="116" y="199" font-size="10.5" fill="#1e293b">amber cell = lower cost</text></g></svg>',
                },
              ],
            },
            {
              q: 'In the bakery pair, the rate is 1.5 litres a loaf and the baker sells 6 loaves to the brewer. Find what each consumes, and check both against their self-sufficient bundles (baker 15 loaves and 7.5 litres; brewer 5 loaves and 10 litres).',
              solution: [
                'Take the specialization outputs as opening stocks: the baker holds 30 loaves and the brewer 20 litres.',
                'Settle the trade bill: 6 loaves at 1.5 litres a loaf cost the brewer $6 \\times 1.5 = 9$ litres.',
                'So, the baker keeps $30 - 6 = 24$ loaves and receives 9 litres, consuming 24 loaves and 9 litres.',
                'Now, the brewer keeps $20 - 9 = 11$ litres and receives 6 loaves, consuming 6 loaves and 11 litres.',
                'Check her: 24 beats 15 loaves and 9 beats 7.5 litres. Check him: 6 beats 5 loaves and 11 beats 10 litres.',
                'Hence both consume more of both goods at the 1.5-litre rate, as the three-step method promised.',
              ],
              answer: 'The baker consumes 24 loaves and 9 litres; the brewer 6 loaves and 11 litres — both beat self-sufficiency in both goods.',
            },
            {
              q: 'Suppose the baker\'s kettle lets her make 30 loaves or 24 litres a day (assumed), while the brewer stays at 10 loaves or 20 litres. Show that the baker is better at both goods, and find the band of rates at which a loaf trade benefits both.',
              solution: [
                'Check absolute advantage first: $30 > 10$ loaves and $24 > 20$ litres, so the baker now beats the brewer at both goods.',
                'Price her units: a loaf costs $\\frac{24}{30} = 0.8$ litres, and a litre costs $\\frac{30}{24} = 1.25$ loaves.',
                'Keep his prices: a loaf still costs the brewer $\\frac{20}{10} = 2$ litres, and a litre still costs him $\\frac{10}{20} = 0.5$ loaves.',
                'Compare: $0.8 < 2$ litres a loaf, so the baker keeps the comparative advantage in loaves; $0.5 < 1.25$ loaves a litre, so the brewer keeps it in brew.',
                'Hence a loaf must trade at strictly between 0.8 and 2 litres of brew for both sides to gain.',
              ],
              answer: 'The baker is better at both goods, yet the comparative advantage stays — baker in loaves (0.8 against 2 litres a loaf), brewer in brew (0.5 against 1.25 loaves a litre); any loaf rate strictly between 0.8 and 2 litres pays both.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A skipper can land 200 kg of fish or 100 kg of prawns a day; a crew member lands 60 kg of fish or 90 kg of prawns (assumed). Find the comparative advantage of each, and the band of prices for fish at which both gain from trading fish for prawns.',
              solution: [
                'Split each full day and price both goods for both fishers.',
                'Take the skipper: 1 kg of fish costs $\\frac{100}{200} = 0.5$ kg of prawns, and 1 kg of prawns costs $\\frac{200}{100} = 2$ kg of fish.',
                'Take the crew member: 1 kg of fish costs $\\frac{90}{60} = 1.5$ kg of prawns, and 1 kg of prawns costs $\\frac{60}{90} = \\frac{2}{3}$ kg of fish.',
                'Compare: $0.5 < 1.5$, so the skipper is the low-cost fisher; $\\frac{2}{3} < 2$, so the crew member is the low-cost prawn catcher.',
                'Hence 1 kg of fish must trade for strictly between 0.5 and 1.5 kg of prawns.',
              ],
              answer: 'Skipper in fish, crew member in prawns; fish trades at strictly between 0.5 and 1.5 kg of prawns per kg of fish.',
            },
            {
              q: 'In the bakery pair, the rate settles at 1.4 litres a loaf. Find each side\'s surplus per loaf traded, and check that the two surpluses sum to the gap between the two opportunity costs.',
              solution: [
                'Take the two opportunity costs of a loaf: 0.5 litres for the baker and 2 litres for the brewer.',
                'Measure her side: she sells at $1.4$ what costs her $0.5$ to make, so she gains $1.4 - 0.5 = 0.9$ litres a loaf.',
                'Measure his side: he pays $1.4$ for what would cost him $2$ to bake himself, so he gains $2 - 1.4 = 0.6$ litres a loaf.',
                'Add the two: $0.9 + 0.6 = 1.5$ litres, which is exactly $2 - 0.5$, the gap between the two costs.',
                'Hence the rate splits a fixed surplus of 1.5 litres a loaf and cannot change its size.',
              ],
              answer: 'Baker 0.9 litres and brewer 0.6 litres a loaf; together 1.5 litres, the whole gap between the two opportunity costs.',
            },
            {
              q: 'The brewer offers to buy loaves at 0.4 litres each. Explain, with numbers, why no trade happens at that price.',
              solution: [
                'Take the baker\'s opportunity cost: baking one loaf costs her 0.5 litres of brew.',
                'Compare the offer with her cost: $0.4 < 0.5$, so every loaf sold would bring her less brew than she gave up to bake it.',
                'So, she would lose $0.5 - 0.4 = 0.1$ litres on each loaf, and at exactly 0.5 she would only break even.',
                'Check his side: the brewer would delight in the price, since $0.4 < 2$ litres, but a trade needs both sides to gain.',
                'Hence the offered rate lies outside the band from 0.5 to 2 litres, and no trade happens.',
              ],
              answer: 'No trade: 0.4 litres is below the baker\'s cost of 0.5 litres a loaf, so she would lose 0.1 litres on every loaf and refuses.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson2: Lesson = {
  id: 'fecon-the-exchange-rate-idea',
  number: '10.2',
  title: 'The Exchange-Rate Idea',
  concepts: [
    'exchange rate',
    'the two-way quote',
    'reciprocal arithmetic',
    'demand for and supply of dollars',
    'the clearing rate',
    'depreciation and appreciation',
    'floating and managed rates',
  ],
  objectives: [
    'Define an exchange rate and read a quote such as 80 rupees a dollar.',
    'Quote any money in terms of the other using the reciprocal, and convert amounts in both directions.',
    'Identify who demands and who supplies dollars and explain the rate as the market\'s clearing price.',
    'Recompute the rupee price of an imported item and the rupee earnings of an exported item after a depreciation.',
    'Distinguish a floating rate from a managed rate in one honest paragraph.',
  ],
  prerequisites: ['fecon-moneys-functions', 'fecon-the-clearing-price'],
  blocks: [
    {
      kind: 'para',
      text: 'The lesson before this one ended with a finding worth carrying forward: differences in opportunity cost make specialization worthwhile, and a price anywhere between what two producers give up leaves both ahead. But trade across a border meets an obstacle the bakery yard never had — each country pays in its own money. An Indian importer cannot hand rupees to a US supplier, and a US tourist cannot buy chai with dollars. Before the goods can move, one money must be exchanged for another, and that exchange gives money itself a price. This lesson is about that price: the exchange rate, worked through with the rupee and the dollar as the standing example, and with every number clearly an assumed value.',
    },
    { kind: 'heading', text: 'The Price Of One Money In Terms Of Another' },
    {
      kind: 'para',
      text: 'Formally, the exchange rate is a price like any other, except that the good being priced is money. The dollar-rupee exchange rate is the number of rupees one US dollar costs. Take ₹80 a dollar as the standing assumed value of this lesson — real rates move every day, and no number here is a live market fact. The quote says exactly what any price says: hand over ₹80, receive one dollar; hand over ₹160, receive two. The kiosk, the bank counter and the phone app are all selling the same good — dollars — and quoting its price in rupees.',
    },
    {
      kind: 'para',
      text: 'Money\'s functions, met earlier in this book, explain why this price exists at all. Inside a country the rupee is the unit of account — every price is quoted in it, so goods never need repricing as they change hands. Across the border the yardsticks change: the dollar prices American goods and the rupee prices Indian goods, and neither money is automatically usable in the other\'s shops. The exchange rate is the conversion factor between the two yardsticks — the price that lets a price in dollars be read as a price in rupees.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Exchange Rate',
      text: 'The exchange rate between two moneys is said to be the price of one of them expressed in the other: the number of units of one money that one unit of the other costs. Thus, if one US dollar costs ₹80, the exchange rate is ₹80 a dollar — the dollar priced in rupees.',
    },
    {
      kind: 'para',
      text: 'For example, the same definition prices every pair of moneys:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'a dollar at ₹80 means ₹80 must be given up for every dollar bought — the dollar is the good, and rupees are the price;',
        'a euro at ₹88 (again an assumed value) is the same kind of statement about a different money;',
        'the direction matters: the quote prices the foreign money in home money, which is why a rise in this number means a dearer dollar, not a stronger rupee.',
      ],
    },
    {
      kind: 'para',
      text: 'Every exchange rate therefore contains two prices at once. If a dollar costs ₹80, then a rupee costs one eightieth of a dollar — and boards that serve tourists often display both directions, because an American visitor thinks in dollars-per-rupee while an Indian traveller thinks in rupees-per-dollar. The derivation below works the second price out of the first, and the ledger figure beneath it sets the two side by side.',
    },
    {
      kind: 'derivation',
      title: 'The Two-Way Quote',
      statement: 'Derive the dollar price of one rupee from the rupee price of one dollar, and verify it.',
      steps: [
        {
          label: 'Start from the given quote',
          formula: '1 \\text{ dollar} = 80 \\text{ rupees}',
          explanation: 'The kiosk board prices one dollar at ₹80, which is the assumed standing value of this lesson.',
        },
        {
          label: 'Turn the equation around',
          formula: '1 \\text{ rupee} = \\frac{1}{80} \\text{ dollar}',
          explanation: 'If ₹80 buys one dollar, then one rupee buys one eightieth of a dollar — dividing both sides by 80 turns the dollar price into the rupee price.',
        },
        {
          label: 'Do the division',
          formula: '\\frac{1}{80} = 0.0125',
          explanation: 'One rupee costs 0.0125 dollars — one and a quarter US cents — which is the same market read in the other direction.',
        },
        {
          label: 'Verify by multiplying back',
          formula: '0.0125 \\times 80 = 1',
          explanation: 'The reciprocal of the reciprocal is the original rate, so the two quotes cannot disagree with each other.',
        },
      ],
      result: 'One rupee costs $1/80 = 0.0125$ dollars; the two-way quote of one market is ₹80 a dollar and $0.0125$ a rupee.',
    },
    {
      kind: 'figure',
      caption:
        'The two-way quote as a ledger. The left panel prices the dollar in rupees — the familiar direction on every board. The right panel prices the rupee in dollars, the reciprocal, and shows the computation: 1 ÷ 80 = 0.0125, checked by multiplying back to one dollar. The bottom line converts each way: ₹500 fetches $6.25, and $200 fetches ₹16,000.',
      svg: '<svg viewBox="0 0 680 320" width="100%" role="img" aria-label="Ledger showing one dollar at 80 rupees and one rupee at 0.0125 dollars, with the reciprocal computation and checks"><g font-family="sans-serif"><text x="340" y="26" text-anchor="middle" font-size="13.5" font-weight="600" fill="#1e293b">One price, two directions</text><rect x="30" y="44" width="300" height="150" fill="#e2e8f0" stroke="#d97706" stroke-width="1.8"/><text x="180" y="68" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">THE DOLLAR, PRICED IN RUPEES</text><text x="180" y="112" text-anchor="middle" font-size="26" font-weight="600" fill="#1e293b">₹80</text><text x="180" y="140" text-anchor="middle" font-size="11.5" fill="#1e293b">= 1 US dollar (assumed rate)</text><text x="180" y="170" text-anchor="middle" font-size="11" fill="#64748b">the familiar direction on every board</text><rect x="350" y="44" width="300" height="150" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/><text x="500" y="68" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">THE RUPEE, PRICED IN DOLLARS</text><text x="500" y="112" text-anchor="middle" font-size="26" font-weight="600" fill="#1e293b">$0.0125</text><text x="500" y="140" text-anchor="middle" font-size="11.5" fill="#1e293b">= 1 Indian rupee (the reciprocal)</text><text x="500" y="170" text-anchor="middle" font-size="11" fill="#64748b">same market, read the other way</text><text x="340" y="226" text-anchor="middle" font-size="13" fill="#334155">reciprocal: 1 ÷ 80 = 0.0125</text><text x="340" y="250" text-anchor="middle" font-size="13" fill="#334155">check: 0.0125 × 80 = 1 dollar</text><text x="340" y="284" text-anchor="middle" font-size="12" fill="#1e293b">₹500 → $6.25 (500 ÷ 80) and $200 → ₹16,000 (200 × 80)</text></g></svg>',
    },
    {
      kind: 'example',
      title: 'Working the two-way quote at the kiosk',
      steps: [
        'Take the standing quote of ₹80 a dollar (assumed) and a traveller holding ₹4,000 to convert.',
        'Split the rupees by the price of a dollar: $4000 \\div 80 = 50$, so the traveller buys 50 dollars.',
        'Now, run the same kiosk in the other direction: an exporter walks in holding $200 to convert.',
        'Multiply the dollars by the rupee price: $200 \\times 80 = 16000$, so the exporter receives ₹16,000.',
        'Check that the two legs agree: $50 \\times 80 = 4000$ rupees and $16000 \\times 0.0125 = 200$ dollars, so neither direction contradicts the other.',
        'Hence the two-way quote is one price read in two directions, and the reciprocal arithmetic keeps both readings honest.',
      ],
      answer: '₹4,000 buys $50, and $200 buys ₹16,000 — the same rate seen from each side of the counter.',
    },
    {
      kind: 'formula',
      name: 'The reciprocal rule for the two-way quote',
      latex: '1 \\text{ rupee} = \\frac{1}{E} \\text{ dollars}',
      note: 'where E rupees is the price of one dollar; every exchange rate hides a second, reciprocal price.',
    },
    { kind: 'heading', text: 'Demanders And Suppliers Of Dollars' },
    {
      kind: 'para',
      text: 'Where does the demand for dollars come from? From everyone who must PAY dollars: the importer of gadgets whose US supplier invoices in dollars; the student paying a foreign university\'s fee; the tourist booking hotels abroad. Each arrives at the foreign exchange market holding rupees and wanting dollars, so each is a buyer of dollars, paying with rupees. And when the dollar becomes dearer, importing, studying abroad and foreign travel all become more expensive in rupees — which is why the quantity of dollars demanded falls as the rupee price of a dollar rises.',
    },
    {
      kind: 'para',
      text: 'And the supply of dollars? It comes from everyone who RECEIVES dollars and needs rupees: the exporter who ships handicrafts, software or tea and is paid in dollars; the foreign investor who brings dollars to buy Indian shares or build an Indian factory. Both hold dollars but spend rupees — on wages, materials and chai — so both arrive as sellers of dollars, taking rupees in payment. The dollar, in short, is the good on the counter of this market, and the rupee is the money at the till.',
    },
    {
      kind: 'para',
      text: 'Chapter 3\'s apparatus now applies without modification. Put the quantity of dollars traded per day on one axis and the rupee price of a dollar on the other: demand slopes down, because a dearer dollar chokes off imports; supply slopes up, because a dearer dollar tempts more exporters and investors to sell their dollars; and the crossing point is the clearing rate — the exchange rate at which the quantity of dollars demanded equals the quantity supplied. If the rate sat above the crossing, dollars would pile up unsold and sellers would cut the price; below it, unsatisfied buyers would bid it up. The figure below draws the market.',
    },
    {
      kind: 'figure',
      caption:
        'The market for dollars, first pass. Importers, students and travellers demand dollars (green line); exporters and foreign investors supply them (teal line). Where the lines cross, the quantity of dollars demanded equals the quantity supplied, and the clearing rate is ₹80 a dollar — the same cross that cleared the wheat market in Chapter 3, with a different good on the counter.',
      svg: '<svg viewBox="0 0 640 360" width="100%" role="img" aria-label="Supply and demand for dollars, crossing at the clearing rate of 80 rupees per dollar"><g font-family="sans-serif"><text x="330" y="24" text-anchor="middle" font-size="13.5" font-weight="600" fill="#1e293b">The market for dollars, first pass</text><line x1="80" y1="50" x2="80" y2="310" stroke="#1e293b" stroke-width="1.6"/><line x1="80" y1="310" x2="600" y2="310" stroke="#1e293b" stroke-width="1.6"/><text transform="rotate(-90 28 180)" x="28" y="180" text-anchor="middle" font-size="11.5" fill="#64748b">price of one dollar (₹)</text><text x="340" y="338" text-anchor="middle" font-size="11.5" fill="#64748b">quantity of dollars (per day)</text><line x1="80" y1="150" x2="560" y2="150" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="80" y1="210" x2="560" y2="210" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/><text x="72" y="154" text-anchor="end" font-size="10.5" fill="#64748b">₹85</text><text x="72" y="184" text-anchor="end" font-size="10.5" fill="#64748b">₹80</text><text x="72" y="214" text-anchor="end" font-size="10.5" fill="#64748b">₹75</text><line x1="80" y1="180" x2="316" y2="180" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="320" y1="180" x2="320" y2="310" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="120" y1="100" x2="520" y2="260" stroke="#2563eb" stroke-width="2.4"/><line x1="120" y1="260" x2="520" y2="100" stroke="#334155" stroke-width="2.4"/><circle cx="320" cy="180" r="4.5" fill="#7c3aed"/><line x1="240" y1="78" x2="313" y2="172" stroke="#7c3aed" stroke-width="1.2"/><text x="120" y="72" font-size="11.5" font-weight="600" fill="#7c3aed">the market clears at ₹80 a dollar</text><text x="470" y="282" text-anchor="middle" font-size="10.8" font-weight="600" fill="#2563eb">demand for dollars</text><text x="470" y="296" text-anchor="middle" font-size="10.8" fill="#2563eb">importers and travellers</text><text x="185" y="282" text-anchor="middle" font-size="10.8" font-weight="600" fill="#334155">supply of dollars</text><text x="185" y="296" text-anchor="middle" font-size="10.8" fill="#334155">exporters and investors</text><text x="320" y="326" text-anchor="middle" font-size="11" fill="#1e293b">Q*</text></g></svg>',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Money Is Just Another Good',
      text: 'In this market the dollar plays the role wheat played in Chapter 3: it is the thing being bought and sold, and its price in rupees moves to clear the market. The clearing-price apparatus did not change one bit — only the good standing at the centre of the diagram.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Rate Rises, The Rupee Falls',
      text: 'Because the quote prices the DOLLAR in rupees, a rise in the rate is a dearer dollar and therefore a CHEAPER rupee. Students who read "the rate went up" as "the rupee strengthened" have the direction exactly backwards — this is the commonest error in the chapter, and it flips every answer that follows.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Exchange rate', def: 'the price of one money expressed in another, such as the number of rupees one US dollar costs.' },
        { term: 'Two-way quote', def: 'the pair of prices implied by a single exchange rate: E rupees a dollar and 1/E dollars a rupee, each the reciprocal of the other.' },
        { term: 'Foreign exchange market', def: 'the market in which one money is bought and sold for another, such as dollars traded against rupees.' },
        { term: 'Clearing rate', def: 'the exchange rate at which the quantity of dollars demanded equals the quantity supplied; the rate where the market clears.' },
      ],
    },
    { kind: 'heading', text: 'Depreciation And Appreciation' },
    {
      kind: 'para',
      text: 'Now let the market move. A money is said to depreciate when it buys fewer units of foreign money than before, and to appreciate when it buys more. For the rupee, depreciation shows up as a RISE in the rupees-per-dollar rate, because each dollar then costs more rupees. Take the assumed move this section works through: the rate rises from ₹78 a dollar to ₹83. Before the move, one rupee bought $1/78 \\approx 0.0128$; after it, $1/83 \\approx 0.0120$ — fewer dollars, so the rupee depreciated. The dollar appreciated over the same move, and both sentences describe one change in a single price.',
    },
    {
      kind: 'para',
      text: 'What does the move DO? Two things worth computing exactly, one on each side of the border: an item priced in dollars becomes dearer in rupees, and a rupee earning paid in dollars becomes larger. The derivation below takes one imported gadget with a $100 list price and one exported handicraft selling at $50 (both assumed values), and reprices each at the old rate and the new one.',
    },
    {
      kind: 'derivation',
      title: 'A Depreciation Worked Through',
      statement: 'Compute the effect of the rate moving from ₹78 to ₹83 a dollar on an imported gadget priced at $100 and an exported handicraft sold at $50 (all values assumed).',
      steps: [
        {
          label: 'Price the gadget at the old rate',
          formula: '100 \\times 78 = 7800',
          explanation: 'The shop must turn 100 dollars into rupees at ₹78 a dollar, so the gadget shelves at ₹7,800.',
        },
        {
          label: 'Reprice it at the new rate',
          formula: '100 \\times 83 = 8300',
          explanation: 'The same 100 dollars now costs ₹8,300, so the imported gadget is ₹500 dearer — a depreciation squeezes importers.',
        },
        {
          label: 'Take the handicraft at the old rate',
          formula: '50 \\times 78 = 3900',
          explanation: 'The exporter sells at 50 dollars and converts at ₹78, banking ₹3,900.',
        },
        {
          label: 'Reprice her at the new rate',
          formula: '50 \\times 83 = 4150',
          explanation: 'The same 50 dollars now converts to ₹4,150 — ₹250 more — so a depreciation lifts the exporter\'s rupee earnings.',
        },
        {
          label: 'Check the two percentages match',
          formula: '\\frac{8300 - 7800}{7800} \\approx 6.4\\%',
          explanation: 'Both rupee amounts rose by about 6.4 per cent — exactly the percentage rise in the rate itself, since every rupee figure here is just a dollar figure times the rate.',
        },
      ],
      result:
        'The gadget rises from ₹7,800 to ₹8,300, and the handicraft\'s rupee earnings rise from ₹3,900 to ₹4,150 — both up about 6.4 per cent, which is the depreciation itself.',
    },
    {
      kind: 'table',
      caption: 'One depreciation, two ledgers (assumed dollar prices)',
      head: ['Item', 'Dollar price', 'At ₹78', 'At ₹83', 'Change'],
      rows: [
        ['Imported gadget (rupee cost)', '100', '₹7,800', '₹8,300', '+₹500'],
        ['Exported handicraft (rupee earnings)', '50', '₹3,900', '₹4,150', '+₹250'],
      ],
    },
    {
      kind: 'formula',
      name: 'The rupee value of a dollar price',
      latex: '\\text{rupees} = \\text{dollars} \\times E',
      note: 'multiply any dollar price — or any dollar earning — by the rupees-per-dollar rate E.',
    },
    {
      kind: 'formula',
      name: 'Percentage change in the rate',
      latex: '\\frac{E_{\\text{new}} - E_{\\text{old}}}{E_{\\text{old}}} \\times 100\\%',
      note: 'with a fixed dollar price, every rupee amount tied to it changes by this same percentage.',
    },
    {
      kind: 'figure',
      caption:
        'What one depreciation does, item by item. The rate moves from ₹78 to ₹83 a dollar, so every dollar price converts into more rupees. Left panel: the imported gadget lists at $100, and its rupee cost rises from ₹7,800 to ₹8,300. Right panel: the exported handicraft sells at $50, and its rupee earnings rise from ₹3,900 to ₹4,150. The same move squeezes the buyer of imports and rewards the earner of exports.',
      svg: '<svg viewBox="0 0 680 370" width="100%" role="img" aria-label="Effect of the rate moving from 78 to 83 rupees per dollar on an imported gadget and an exported handicraft"><g font-family="sans-serif"><text x="340" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">the rate moves: ₹78 → ₹83 per dollar (the rupee depreciates)</text><text x="200" y="44" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">Imported gadget, list price $100</text><line x1="70" y1="58" x2="70" y2="304" stroke="#1e293b" stroke-width="1.6"/><line x1="70" y1="300" x2="330" y2="300" stroke="#1e293b" stroke-width="1.6"/><line x1="70" y1="200" x2="330" y2="200" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="70" y1="100" x2="330" y2="100" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/><text x="62" y="104" text-anchor="end" font-size="10.5" fill="#64748b">₹8,000</text><text x="62" y="204" text-anchor="end" font-size="10.5" fill="#64748b">₹4,000</text><text x="62" y="304" text-anchor="end" font-size="10.5" fill="#64748b">0</text><rect x="90" y="105" width="60" height="195" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><text x="120" y="97" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">₹7,800</text><text x="120" y="318" text-anchor="middle" font-size="11" fill="#1e293b">at ₹78</text><rect x="180" y="92.5" width="60" height="207.5" fill="#2563eb" stroke="#2563eb" stroke-width="1.6"/><text x="210" y="84" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">₹8,300</text><text x="210" y="318" text-anchor="middle" font-size="11" fill="#1e293b">at ₹83</text><line x1="155" y1="105" x2="255" y2="105" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 4"/><text x="262" y="122" font-size="12" font-weight="600" fill="#dc2626">+₹500</text><text x="510" y="44" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">Exported handicraft, sale price $50</text><line x1="380" y1="58" x2="380" y2="304" stroke="#1e293b" stroke-width="1.6"/><line x1="380" y1="300" x2="640" y2="300" stroke="#1e293b" stroke-width="1.6"/><line x1="380" y1="200" x2="640" y2="200" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="380" y1="250" x2="640" y2="250" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/><text x="372" y="204" text-anchor="end" font-size="10.5" fill="#64748b">₹4,000</text><text x="372" y="254" text-anchor="end" font-size="10.5" fill="#64748b">₹2,000</text><text x="372" y="304" text-anchor="end" font-size="10.5" fill="#64748b">0</text><rect x="400" y="202.5" width="60" height="97.5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><text x="430" y="195" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">₹3,900</text><text x="430" y="318" text-anchor="middle" font-size="11" fill="#1e293b">at ₹78</text><rect x="490" y="196.25" width="60" height="103.75" fill="#2563eb" stroke="#2563eb" stroke-width="1.6"/><text x="520" y="188" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">₹4,150</text><text x="520" y="318" text-anchor="middle" font-size="11" fill="#1e293b">at ₹83</text><line x1="465" y1="202.5" x2="565" y2="202.5" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="5 4"/><text x="572" y="190" font-size="12" font-weight="600" fill="#2563eb">+₹250</text></g></svg>',
    },
    {
      kind: 'example',
      title: 'A jam maker ships 60 jars at $6 each (assumed) when the rate is ₹80 a dollar',
      steps: [
        'Set the sale in dollars: $60 \\times 6 = 360$ dollars of jam sold abroad.',
        'Convert at the old rate of ₹80 a dollar: $360 \\times 80 = 28800$, so the maker banks ₹28,800.',
        'Now, let the rupee depreciate and the rate move to ₹85: $360 \\times 85 = 30600$.',
        'So, the same jam at the same dollar price now earns ₹30,600 — ₹1,800 more.',
        'Check: the rate rose $\\frac{85 - 80}{80} = 6.25\\%$, and $28800 \\times 0.0625 = 1800$, so the arithmetic closes.',
        'Hence a depreciation of the rupee raises an exporter\'s rupee earnings even at an unchanged dollar price.',
      ],
      answer: '₹28,800 becomes ₹30,600 — the depreciation adds ₹1,800 to her rupee earnings at an unchanged dollar price.',
    },
    {
      kind: 'para',
      text: 'Read the two panels of the bar figure together and the distribution lesson of the previous lesson repeats itself: one price change, two audiences. Importers, foreign travellers and students abroad are squeezed, because the same dollar bill now costs more rupees. Exporters are rewarded, because the same dollar earning converts to more rupees — which also lets them cut their dollar prices and still keep their rupee margins, making Indian goods easier to sell abroad. Whether the country as a whole gains from a depreciation depends on how much it imports and how much it exports, and that weighing belongs to a later book; the arithmetic of the two panels is this book\'s business.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Depreciation', def: 'a fall in a money\'s value, shown by its buying fewer units of foreign money; for the rupee, a rise in the rupees-per-dollar rate.' },
        { term: 'Appreciation', def: 'a rise in a money\'s value, shown by its buying more units of foreign money; for the rupee, a fall in the rupees-per-dollar rate.' },
        { term: 'Floating exchange rate', def: 'an exchange rate set by supply and demand in the foreign exchange market, with the central bank standing aside.' },
        { term: 'Managed exchange rate', def: 'an exchange rate steered by the central bank, which buys or sells foreign money from its reserves to hold the rate near a chosen path.' },
        { term: 'Foreign exchange reserves', def: 'the stock of foreign money and gold a central bank holds, drawn on when it intervenes in the foreign exchange market.' },
      ],
    },
    { kind: 'heading', text: 'Floating, Managed, And The Central Bank\'s Hand' },
    {
      kind: 'para',
      text: 'Two registers are possible. Under a floating exchange rate, the central bank stands aside and lets the market set the rate — the cross of the market figure above is the whole story. Under a managed rate, the central bank steps in as a buyer or seller of dollars, using the foreign exchange reserves on its balance sheet: selling dollars from its reserves makes dollars cheaper and supports the rupee; buying dollars does the opposite. The motive is usually steadiness — importers and exporters plan better when the rate moves slowly — and the limit is equally plain: reserves are finite, and a bank that leans against the market for long can run short of the very money it is selling.',
    },
    {
      kind: 'para',
      text: 'One honest paragraph about how far this lesson reaches. The market sketched here is a first pass: the full foreign exchange market adds speculators, expectations, interest-rate differences and large capital flows, and the full theory of exchange-rate regimes and balance of payments is deep water. The deep treatment belongs to International Economics and to the banking books on this shelf; this lesson only needed the idea — money has a price, the market sets it, and the price can move.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'From Gold Anchors To Floating Paper',
      text: 'For much of the nineteenth and early twentieth centuries many moneys were tied to gold at fixed rates, so exchange rates barely moved. The fixed-rate system rebuilt after the Bretton Woods agreement of 1944 came apart in the early 1970s, and since then the major moneys have floated against one another — with central banks managing, some more and some less, ever since.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The Exam-Style Ask',
      text: 'Exam-style items test two moves again and again: quote the other direction (a rupee at $1/80 = 0.0125$ dollars), and reprice an import or an export after a move in the rate. Name the direction of the rupee first — depreciated, since the rupees-per-dollar rate rose — before computing; a right number with the wrong direction scores nothing.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'A dollar costs ₹80 (assumed value). What does one rupee cost in dollars?',
          options: ['$0.0125', '$80', '$0.80', '$1.25'],
          answer: 0,
          explain:
            'The two-way quote is the reciprocal: 1 ÷ 80 = 0.0125 dollars a rupee. $80 simply repeats the given quote in the wrong direction; $0.80 drops a place-value zero; and $1.25 is what ₹100 buys, not what one rupee buys.',
        },
        {
          q: 'The rupee-dollar rate moves from ₹78 to ₹83 per dollar. The rupee has:',
          options: [
            'depreciated, because it buys fewer dollars',
            'appreciated, because the number rose',
            'appreciated, because dollars became dearer',
            'not changed, because only a price moved',
          ],
          answer: 0,
          explain:
            'A higher rupees-per-dollar rate is a dearer dollar and therefore a weaker rupee: one rupee now buys 1/83 rather than 1/78 of a dollar. Options B and C read the quote backwards — the dollar being dearer IS the rupee being cheaper — and option D denies the definition of depreciation.',
        },
        {
          q: 'Who supplies dollars to the dollar-rupee market?',
          options: [
            'Indian importers paying US suppliers',
            'Indian travellers going abroad',
            'Exporters receiving dollar payments',
            'Indian students paying foreign fees',
          ],
          answer: 2,
          explain:
            'Exporters earn dollars and sell them for rupees, which is exactly what supplying dollars means. Importers, travellers and students all need to BUY dollars to pay foreigners, so they demand dollars rather than supply them.',
        },
        {
          q: 'An imported gadget lists at $100. The rate moves from ₹80 to ₹84 a dollar. Its rupee price goes from:',
          options: ['₹8,000 to ₹8,400', '₹8,000 to ₹8,040', '₹8,000 to ₹8,800', '₹8,400 to ₹8,800'],
          answer: 0,
          explain:
            'Multiply the dollar price by the rate: 100 × 80 = ₹8,000, then 100 × 84 = ₹8,400 — a rise of 5 per cent, the same as the rate itself. ₹8,040 adds the ₹4 change on one dollar to a $100 bill; ₹8,800 would be the price at ₹88 a dollar; and the last option starts from the new base as if the old price had never existed.',
        },
        {
          q: 'In a purely floating exchange-rate system, the rupee-dollar rate is set by:',
          options: [
            'the central bank using its reserves',
            'supply and demand in the foreign exchange market',
            'an agreement among commercial banks',
            'the government of the United States',
          ],
          answer: 1,
          explain:
            'Floating means the market clears on its own: the demanders and suppliers of dollars set the rate with no official intervening. A central bank leaning on the rate with its reserves describes a managed rate, and no bankers\' agreement or government sets a floating rate.',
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
              q: 'Take the rate as ₹64 a dollar (assumed value). Quote the rupee in dollars, and find how many dollars ₹5,000 buys.',
              solution: [
                'Take the reciprocal to price the rupee: $\\frac{1}{64} = 0.015625$, so one rupee costs about $0.0156$.',
                'Check by multiplying back: $0.015625 \\times 64 = 1$ dollar exactly.',
                'Now, divide the rupee amount by the rupee price of a dollar: $5000 \\div 64 = 78.125$.',
                'So, ₹5,000 buys about $78.13 at this rate.',
                'Hence the two-way quote reads ₹64 a dollar and about $0.0156 a rupee.',
              ],
              answer: 'One rupee costs $0.0156 (exactly 0.015625), and ₹5,000 buys $78.13 (exactly 78.125).',
            },
            {
              q: 'One euro costs ₹88 (assumed value). Quote the rupee against the euro, and find what ₹2,200 fetches in euros.',
              solution: [
                'Take the reciprocal: one rupee costs $\\frac{1}{88} \\approx 0.0114$ euros.',
                'Check: $0.0114 \\times 88 \\approx 1$ euro, so the quote is faithful to within rounding.',
                'Now, divide the rupees by the rupee price of a euro: $2200 \\div 88 = 25$.',
                'So, ₹2,200 fetches exactly €25.',
                'Hence the two-way quote reads ₹88 a euro and about €0.0114 a rupee.',
              ],
              answer: '€0.0114 a rupee (exactly 1/88), and ₹2,200 = €25.',
            },
            {
              q: 'A student abroad pays a fee of $900 (assumed). The rate moves from ₹70 to ₹77 a dollar. Find the rupee cost of the fee before and after, and the increase.',
              solution: [
                'Multiply the dollar fee by each rate in turn.',
                'Take the old rate: $900 \\times 70 = 63000$, so the fee costs ₹63,000.',
                'Now, the new rate: $900 \\times 77 = 69300$, so the same fee costs ₹69,300.',
                'So, the increase is $69300 - 63000 = 6300$ rupees.',
                'Check: the rate rose $\\frac{77 - 70}{70} = 10\\%$, and $63000 \\times 0.10 = 6300$, so the arithmetic closes.',
                'Hence the depreciation adds ₹6,300 to a fee whose dollar price never changed.',
              ],
              answer: '₹63,000 becomes ₹69,300 — an increase of ₹6,300 on the same dollar fee.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A money-changer\'s board quotes one rupee at $0.02 (assumed value). Find the rupee price of a dollar, and say whether the rupee has appreciated or depreciated relative to the ₹80 situation of this lesson.',
              solution: [
                'Take the reciprocal of the quote: one dollar costs $\\frac{1}{0.02} = 50$ rupees.',
                'Check: $0.02 \\times 50 = 1$ rupee, so ₹50 a dollar and $0.02 a rupee are the same price.',
                'Compare with the lesson\'s ₹80: a dollar now costs fewer rupees, so the dollar is cheaper and the rupee dearer.',
                'Equivalently, one rupee buys $0.02 > 0.0125$ dollars — more dollars than before.',
                'Hence the rupee has appreciated; the rate fell from ₹80 to ₹50 a dollar.',
              ],
              answer: '₹50 a dollar; the rupee has appreciated.',
            },
            {
              q: 'A firm imports components worth $1,200 a month and exports goods worth $800 a month (assumed). The rate moves from ₹79 to ₹84 a dollar. Find its net rupee payment before and after, and the change.',
              solution: [
                'Split the firm into two legs: the import bill and the export earnings.',
                'Take the import bill: $1200 \\times 79 = 94800$, and at the new rate $1200 \\times 84 = 100800$.',
                'Take the export earnings: $800 \\times 79 = 63200$, and at the new rate $800 \\times 84 = 67200$.',
                'So, the net payment rises from $94800 - 63200 = 31600$ to $100800 - 67200 = 33600$ rupees.',
                'Check: the net dollar outflow is $1200 - 800 = 400$, and $400 \\times (84 - 79) = 2000$, matching the change.',
                'Hence the depreciation costs the firm ₹2,000 a month, because it is a net importer.',
              ],
              answer: 'The net payment rises from ₹31,600 to ₹33,600 — an increase of ₹2,000 a month.',
            },
            {
              q: 'Indian travellers\' demand for dollars rises sharply while export earnings are unchanged. Using supply and demand, state what happens to the rupee, and who gains.',
              solution: [
                'Shift the demand curve for dollars to the right; leave the supply curve where it was.',
                'So, at the old rate a shortage of dollars appears, and buyers bid the price of a dollar up.',
                'Now, a higher rupees-per-dollar rate is the definition of the rupee depreciating.',
                'Hence exporters gain, because each dollar earned converts into more rupees.',
                'But travellers and importers lose, because each dollar costs more rupees than before.',
              ],
              answer: 'The rupee depreciates; exporters gain, while travellers and importers of foreign goods pay more.',
              figures: [
                {
                  caption: 'A rise in the demand for dollars shifts the demand curve right; the clearing price of a dollar rises from ₹80 toward ₹86, which is the rupee depreciating.',
                  svg: '<svg viewBox="0 0 320 240" width="100%" role="img" aria-label="Demand for dollars rises, raising the clearing price of a dollar"><g font-family="sans-serif"><text x="160" y="18" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">demand for dollars rises</text><line x1="40" y1="30" x2="40" y2="205" stroke="#1e293b" stroke-width="1.5"/><line x1="40" y1="200" x2="295" y2="200" stroke="#1e293b" stroke-width="1.5"/><text x="168" y="220" text-anchor="middle" font-size="10.5" fill="#64748b">dollars (per day)</text><line x1="70" y1="180" x2="280" y2="45" stroke="#334155" stroke-width="2.2"/><line x1="60" y1="110" x2="270" y2="190" stroke="#2563eb" stroke-width="2.2"/><line x1="95" y1="100" x2="295" y2="180" stroke="#2563eb" stroke-width="2.2"/><line x1="40" y1="138" x2="135" y2="138" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="40" y1="124" x2="156" y2="124" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="4 3"/><circle cx="135" cy="138" r="3.5" fill="#2563eb"/><circle cx="156" cy="124" r="3.5" fill="#7c3aed"/><text x="36" y="142" text-anchor="end" font-size="10.5" fill="#1e293b">₹80</text><text x="36" y="128" text-anchor="end" font-size="10.5" fill="#1e293b">₹86</text><text x="56" y="104" text-anchor="end" font-size="10.5" font-weight="600" fill="#2563eb">D1</text><text x="91" y="92" text-anchor="end" font-size="10.5" font-weight="600" fill="#2563eb">D2</text><text x="283" y="50" font-size="10.5" font-weight="600" fill="#334155">S</text><line x1="150" y1="152" x2="188" y2="147" stroke="#7c3aed" stroke-width="1.6"/><polygon points="188,147 179,142 180,151" fill="#7c3aed"/></g></svg>',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}

const lesson3: Lesson = {
  id: 'fecon-globalisations-register',
  number: '10.3',
  title: 'Globalisation\u2019s Register',
  concepts: [
    'globalisation as market integration',
    'gains from trade and remittances',
    'volatile capital flows and the exchange rate',
    'tariffs and the deadweight wedge',
    'the WTO and trade agreements',
    'the 1991 liberalisation',
    'the fairness question of adjustment',
  ],
  objectives: [
    'Define globalisation as the integration of the markets for goods, capital, people and ideas across borders, with an Indian example of each flow.',
    'Record the gains column: specialisation on comparative advantage, larger markets, cheaper inputs, technology transfer and remittances.',
    'Record the discontents column: import competition and the shrinking industry, volatile capital flows moving the exchange rate, and the fairness question.',
    'Compute a tariff\'s revenue and its two deadweight losses with the chapter-5 wedge arithmetic, and explain who pays the wedge.',
    'Tell the Indian story since 1991 qualitatively: liberalisation, services exports and the standing debate on openness.',
  ],
  prerequisites: ['fecon-the-comparative-logic', 'fecon-the-exchange-rate-idea'],
  blocks: [
    { kind: 'para', text: 'Lessons 10.1 and 10.2 built the arithmetic of the doorway: the comparative logic that makes trade pay, and the exchange rate that prices one money in another. This lesson steps back and looks at the doorway itself. Globalisation is usually argued in slogans; economics prefers a **register** — a ledger with a gains column, a discontents column, and a policy page at the end. That register is what this lesson writes.' },
    { kind: 'para', text: 'The honesty rule of the book holds to the last chapter. The gains and the discontents are recorded as arithmetic and as lived adjustment; the Indian story is told qualitatively; and every number that appears below is an assumed, illustrative value, not a statistic about the real economy.' },

    { kind: 'heading', text: 'The Four Crossings' },
    { kind: 'para', text: 'Ask an economist what globalisation is and the answer is narrower — and sharper — than the newspaper\'s. The economic definition says nothing about food, film or fashion. It names exactly four markets integrating across borders, and it is a matter of degree: an economy is more globalised when its goods, funds, workers and knowledge cross borders more easily, so that events abroad move prices and incomes at home.' },
    { kind: 'callout', tone: 'definition', title: 'Globalisation', text: 'An economy is said to be globalised, in the economic sense, when its markets for goods, capital, people and ideas are integrated with the same markets abroad, so that a price or income change in one country moves prices and incomes in the other. Thus, integration is a matter of degree: if a change in the world price $P_w$ leaves the home price $P$ unmoved, the two markets are separate, and the closer $P$ follows $P_w$, the more integrated they are.' },
    { kind: 'para', text: 'Each crossing has an Indian face, and the figure below gathers all four onto one border. For example:' },
    { kind: 'list', ordered: true, marker: 'roman', items: [
      'Goods: medicines, gems and engineering goods leave Indian ports; crude oil and machinery land at them.',
      'Capital: a foreign firm\'s savings build an Indian plant, and Indian companies in turn buy firms abroad.',
      'People: workers and students cross out; their wages cross back as remittances.',
      'Ideas: software standards and designs travel out; production know-how travels in.',
    ] },
    { kind: 'figure', caption: 'The four crossings of globalisation, each with an Indian example, drawn across one border. No lane is one-way: goods, people and ideas move in both directions, and the capital lane shown carries foreign investment into India. Notice that the people lane is really two lanes — the workers go out, but their wages come back, and that return arrow is the remittance.', svg: '<svg viewBox="0 0 880 500" width="100%" role="img" aria-label="Four flows crossing a border between India and the world: goods, capital, people and ideas, each with an Indian example" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="70" width="340" height="370" rx="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/><rect x="520" y="70" width="340" height="370" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/><text x="190" y="94" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">INDIA</text><text x="690" y="94" font-size="13" font-weight="bold" fill="#334155" text-anchor="middle">THE WORLD</text><line x1="440" y1="70" x2="440" y2="440" stroke="#d97706" stroke-width="2" stroke-dasharray="10 6"/><text x="440" y="60" font-size="10.5" fill="#d97706" text-anchor="middle">THE BORDER</text><rect x="30" y="123" width="86" height="24" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/><text x="73" y="139" font-size="11.5" font-weight="bold" fill="#1e293b" text-anchor="middle">GOODS</text><rect x="30" y="213" width="86" height="24" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/><text x="73" y="229" font-size="11.5" font-weight="bold" fill="#1e293b" text-anchor="middle">CAPITAL</text><rect x="30" y="317" width="86" height="24" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/><text x="73" y="333" font-size="11.5" font-weight="bold" fill="#1e293b" text-anchor="middle">PEOPLE</text><rect x="30" y="396" width="86" height="24" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/><text x="73" y="412" font-size="11.5" font-weight="bold" fill="#1e293b" text-anchor="middle">IDEAS</text><line x1="132" y1="118" x2="742" y2="118" stroke="#2563eb" stroke-width="2.2"/><polygon points="742,112.5 742,123.5 754,118" fill="#2563eb"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="581" y="104" font-size="10.5" fill="#1e293b" text-anchor="middle">medicines and gems go out</text><line x1="748" y1="152" x2="138" y2="152" stroke="#d97706" stroke-width="2.2"/><polygon points="138,146.5 138,157.5 126,152" fill="#d97706"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="287" y="172" font-size="10.5" fill="#1e293b" text-anchor="middle">crude oil and machinery come in</text><line x1="748" y1="225" x2="138" y2="225" stroke="#d97706" stroke-width="2.2"/><polygon points="138,219.5 138,230.5 126,225" fill="#d97706"/><text x="589" y="211" font-size="10.5" fill="#1e293b" text-anchor="middle">a foreign firm builds a plant in India</text><line x1="132" y1="312" x2="742" y2="312" stroke="#2563eb" stroke-width="2.2"/><polygon points="742,306.5 742,317.5 754,312" fill="#2563eb"/><text x="560" y="298" font-size="10.5" fill="#1e293b" text-anchor="middle">workers and students go abroad</text><line x1="748" y1="346" x2="138" y2="346" stroke="#d97706" stroke-width="2.2" stroke-dasharray="8 5"/><polygon points="138,340.5 138,351.5 126,346" fill="#d97706"/><text x="320" y="366" font-size="10.5" fill="#1e293b" text-anchor="middle">wages sent home as remittances</text><line x1="146" y1="408" x2="734" y2="408" stroke="#334155" stroke-width="2.2"/><polygon points="146,402.5 146,413.5 134,408" fill="#334155"/><polygon points="734,402.5 734,413.5 746,408" fill="#334155"/><text x="570" y="394" font-size="10.5" fill="#1e293b" text-anchor="middle">software and standards travel out</text><text x="320" y="430" font-size="10.5" fill="#1e293b" text-anchor="middle">production know-how travels in</text><line x1="30" y1="478" x2="70" y2="478" stroke="#2563eb" stroke-width="2.2"/><polygon points="70,473 70,483 80,478" fill="#2563eb"/><text x="88" y="482" font-size="10.5" fill="#1e293b">out of India</text><line x1="250" y1="478" x2="222" y2="478" stroke="#d97706" stroke-width="2.2"/><polygon points="222,473 222,483 210,478" fill="#d97706"/><text x="258" y="482" font-size="10.5" fill="#1e293b">into India</text><line x1="384" y1="478" x2="436" y2="478" stroke="#334155" stroke-width="2.2"/><polygon points="384,473 384,483 372,478" fill="#334155"/><polygon points="436,473 436,483 448,478" fill="#334155"/><text x="456" y="482" font-size="10.5" fill="#1e293b">both ways</text></svg>' },
    { kind: 'para', text: 'Two things to notice in the figure. First, no lane is one-way in reality: the figure shows the dominant Indian direction of each flow, but goods, ideas and capital all cross in both directions. Second, the people lane carries a hidden return flow: for India, remittances are one of the largest single inflows of foreign money — a qualitative fact this book states without inventing a figure for it.' },
    { kind: 'terms', items: [
      { term: 'Globalisation', def: 'the growing integration of the markets for goods, capital, people and ideas across national borders.' },
      { term: 'Integration of markets', def: 'the degree to which a price change in one country\'s market moves prices and incomes in another country\'s.' },
      { term: 'Gains from trade', def: 'the surplus created when producers specialise on comparative advantage and exchange at a price between their opportunity costs.' },
      { term: 'Remittance', def: 'money earned abroad and sent home by a worker; for India, a major inflow of foreign money.' },
      { term: 'Capital flow', def: 'money that crosses borders to buy assets; foreign direct investment builds plants, portfolio investment buys paper.' },
      { term: 'Foreign direct investment', def: 'capital that crosses a border to build or buy a lasting business presence, as when a foreign firm builds an Indian plant.' },
      { term: 'Tariff', def: 'a tax charged on a good as it crosses the border into a country.' },
      { term: 'Deadweight loss', def: 'value destroyed rather than transferred by a wedge between the buyers\' price and the sellers\' price; the two triangles of the tariff diagram.' },
      { term: 'Protection', def: 'policy that shields domestic producers from foreign competition, chiefly by tariffs; its honest cost is paid by buyers.' },
      { term: 'Trade agreement', def: 'a negotiated promise between governments to lower trade barriers against each other on agreed terms.' },
      { term: 'World Trade Organization', def: 'the multilateral forum, created in 1995 as successor to the GATT, where member governments negotiate trade rules and settle disputes; India is a founding member.' },
      { term: 'Liberalisation', def: 'the dismantling of legal barriers to trade and investment, as India began doing from 1991.' },
      { term: 'Trade openness', def: 'how freely goods, capital, people and ideas may cross a country\'s borders; the policy variable behind globalisation.' },
    ] },

    { kind: 'heading', text: 'The Gains Column' },
    { kind: 'para', text: 'The first column is arithmetic, not mood. Lesson 10.1 proved that two producers who specialise on comparative advantage and trade at a price between their opportunity costs both end up with more than either could alone. Carry that logic across every industry and you have the deepest gain globalisation records: each economy concentrates on what it is comparatively good at, and total output rises. The shrinking industry of lesson 10.1 — the one that contracts so the other can expand — belongs to the other column, and we will meet it there.' },
    { kind: 'para', text: 'Around that core sit three supporting entries. Larger markets: a producer who could sell only to one country\'s buyers now sells to the world\'s, and bigger scale can carry lower average cost, the logic of chapter 6. Cheaper inputs: an importer of components buys at the world price, and every rupee saved on an input is a rupee off the cost curve. And ideas cross with the goods and the capital: the machinery, methods and standards that arrive with foreign plants and partners — technology transfer — are the quiet fourth entry.' },
    { kind: 'para', text: 'The people flow writes its own entry. A worker abroad earns a foreign wage, and the part sent home is a remittance. For India, remittances are one of the largest single inflows of foreign money — stated qualitatively, without an invented figure — and unlike a loan, a remittance is earned income, not a debt to be repaid.' },
    { kind: 'example', title: 'Tracing one remittance through the home economy (an assumed value)', steps: [
      'Take a worker in the Gulf who sends home $200 a month — an assumed, illustrative value.',
      'Now, the family\'s purchasing power rises by the rupee value of $200 at the ruling exchange rate, although the family produced nothing new for the home market that month.',
      'So, when the family spends at local shops, the shopkeeper\'s income rises, and her spending raises someone else\'s — the spending rounds of the government\'s ledger chapter.',
      'Check, nothing is owed back: the inflow is a wage, not a loan.',
      'Hence a remittance converts work done abroad into purchasing power at home, and the lift spreads through local spending.',
    ], answer: 'A remittance is earned income returning home; it raises local incomes through spending and creates no debt.' },
    { kind: 'callout', tone: 'insight', title: 'The first column is surplus arithmetic', text: 'None of the gains column is a mood. Specialisation is the surplus of lesson 10.1, cheaper inputs are a cost-curve shift, and remittances are incomes crossing a border. Globalisation\'s register is the book\'s own arithmetic, wearing a border stamp.' },

    { kind: 'heading', text: 'The Discontents Column' },
    { kind: 'para', text: 'The second column is just as honest. When imports enter at the world price, the domestic industry holding the comparative disadvantage must shrink — that was the painful half of lesson 10.1\'s arithmetic. The economy as a whole gains, but the workers, firms and towns of the shrinking industry bear the adjustment: retraining is slow, moving is costly, and a closed mill does not read aggregate statistics. The honest phrase is concentrated losses against diffuse gains — and the pain is not less real for being local.' },
    { kind: 'para', text: 'Capital has its own entry. Lesson 10.2 built the exchange rate as the price of one money in another, and money that crosses borders easily can leave just as easily. When foreign investors exit suddenly, they sell rupees for dollars, the demand for dollars rises, and the rupee price of a dollar rises — the rupee slides. Everything priced in dollars then costs more, from crude oil to the repayments of firms that borrowed abroad. An open capital lane is a gain in calm weather and a shock in a storm.' },
    { kind: 'example', title: 'A sudden exit moves the exchange rate (assumed values)', steps: [
      'Take the exchange rate as 83 rupees per dollar, and suppose foreign investors suddenly pull out — both assumed values.',
      'Now, the exit raises the demand for dollars; suppose the rupee slides to 87 per dollar.',
      'So, an imported component priced at $10 cost $10 \\times 83 = 830$ rupees before, and costs $10 \\times 87 = 870$ rupees after.',
      'Check, the rise is $870 - 830 = 40$ rupees, or $\\frac{40}{830} \\approx 4.8\%$ — the import bill climbs with the slide.',
      'Also, an exporter earning $1{,}000$ dollars receives $83{,}000$ rupees before and $87{,}000$ after — the same slide squeezes importers and rewards exporters, the two-sided mechanism of lesson 10.2.',
      'Hence a sudden exit works through the exchange rate: dearer imports, better rupee receipts on exports, and squeezed dollar borrowers, all at once.',
    ], answer: 'The exit moves the exchange rate, and the exchange rate moves every border price at once.' },
    { kind: 'para', text: 'That leaves the fairness entry, which is a question rather than a sum. Even when the register\'s total is positive — the gains outweigh the losses — the two columns are not paid by the same people. Buyers spread their gains thin across millions; the shrinking industry loses in chunks. Whether the winners should compensate the losers, and how, is the standing political question of every open economy; the register records it and does not settle it.' },
    { kind: 'callout', tone: 'warn', title: 'Two slogans to distrust', text: 'Distrust the two loudest slogans. "Trade is a contest between countries, so one side must lose" is false: exchange at a price between opportunity costs gains both sides. "Cheap imports simply destroy jobs" is false as stated: buyers\' gains and redirected resources are real. The honest complaint is the adjustment — concentrated, slow and political — not the trade itself.' },

    { kind: 'heading', text: 'The Policy Register' },
    { kind: 'para', text: 'What can a government actually do about the register? The oldest instrument is the **tariff**, a tax charged on a good as it crosses the border. And the arithmetic is not new at all: a tariff is a tax, and chapter 5 already solved a tax. The wedge between the price buyers pay and the price sellers receive, the rectangle of revenue, the two triangles of deadweight loss — all of it returns unchanged.' },
    { kind: 'para', text: 'The one novelty is the seller behind the price. In the small-economy diagram, the world offers the home market an endless supply at the world price $P_w$, so the world supply curve is simply a horizontal line. The figure below re-draws chapter 5\'s wedge for an imported good.' },
    { kind: 'figure', caption: 'The tariff wedge on an imported good. At the world price, home supply is Qs₁ and home demand is Qd₁, so imports span the gap between them. The tariff lifts the price to the higher dashed line: home supply expands to Qs₂, demand contracts to Qd₂, and imports shrink. The rectangle between the two price lines over the surviving imports is the government\'s revenue; the two triangles beside it are the production-side and consumption-side deadweight losses.', svg: '<svg viewBox="0 0 780 450" width="100%" role="img" aria-label="Tariff wedge diagram with world price and tariff-inclusive price lines, tariff revenue rectangle and two deadweight-loss triangles" xmlns="http://www.w3.org/2000/svg"><text x="80" y="16" font-size="11" fill="#1e293b">Price (₹ per unit)</text><line x1="80" y1="390" x2="80" y2="36" stroke="#1e293b" stroke-width="1.6"/><polygon points="74,36 86,36 80,24" fill="#1e293b"/><line x1="80" y1="390" x2="646" y2="390" stroke="#1e293b" stroke-width="1.6"/><polygon points="646,384 646,396 658,390" fill="#1e293b"/><text x="360" y="432" font-size="11" fill="#1e293b" text-anchor="middle">Quantity (units per month)</text><line x1="80" y1="290" x2="600" y2="290" stroke="#d97706" stroke-width="2" stroke-dasharray="9 6"/><text x="86" y="283" font-size="11" fill="#d97706">world price</text><line x1="80" y1="240" x2="600" y2="240" stroke="#7c3aed" stroke-width="2" stroke-dasharray="9 6"/><text x="86" y="233" font-size="11" fill="#7c3aed">price with tariff</text><line x1="140" y1="340" x2="550" y2="100" stroke="#2563eb" stroke-width="2.4"/><text x="556" y="98" font-size="11.5" fill="#2563eb">S (home supply)</text><line x1="140" y1="100" x2="550" y2="340" stroke="#334155" stroke-width="2.4"/><text x="556" y="346" font-size="11.5" fill="#334155">D (home demand)</text><rect x="311" y="240" width="68" height="50" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><polygon points="225,290 311,290 311,240" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/><polygon points="379,240 465,240 465,290" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/><line x1="268" y1="276" x2="268" y2="306" stroke="#dc2626" stroke-width="1.4"/><text x="268" y="320" font-size="11" fill="#dc2626" text-anchor="middle">production-side loss</text><line x1="345" y1="292" x2="345" y2="336" stroke="#d97706" stroke-width="1.4"/><text x="345" y="350" font-size="11" fill="#d97706" text-anchor="middle">tariff revenue</text><line x1="430" y1="262" x2="430" y2="306" stroke="#dc2626" stroke-width="1.4"/><text x="430" y="320" font-size="11" fill="#dc2626" text-anchor="middle">consumption-side loss</text><line x1="225" y1="390" x2="225" y2="397" stroke="#1e293b" stroke-width="1.4"/><text x="225" y="412" font-size="11" fill="#1e293b" text-anchor="middle">Qs₁</text><line x1="311" y1="390" x2="311" y2="397" stroke="#1e293b" stroke-width="1.4"/><text x="311" y="412" font-size="11" fill="#1e293b" text-anchor="middle">Qs₂</text><line x1="379" y1="390" x2="379" y2="397" stroke="#1e293b" stroke-width="1.4"/><text x="379" y="412" font-size="11" fill="#1e293b" text-anchor="middle">Qd₂</text><line x1="465" y1="390" x2="465" y2="397" stroke="#1e293b" stroke-width="1.4"/><text x="465" y="412" font-size="11" fill="#1e293b" text-anchor="middle">Qd₁</text><line x1="612" y1="246" x2="612" y2="284" stroke="#1e293b" stroke-width="1.8"/><polygon points="606,248 618,248 612,240" fill="#1e293b"/><polygon points="606,282 618,282 612,290" fill="#1e293b"/><text x="622" y="269" font-size="11" fill="#1e293b">the tariff</text></svg>' },
    { kind: 'example', title: 'A tariff on an imported electronic good (assumed values)', steps: [
      'Take a small electronic good with a world price of 100 rupees, and suppose the government imposes a tariff of 20 rupees per unit.',
      'So, domestic buyers and sellers face the tariff-inclusive price $100 + 20 = 120$ rupees.',
      'Let domestic demand be $Q_d = 200 - P$ and domestic supply be $Q_s = P/2$.',
      'At the world price: $Q_d = 100$ and $Q_s = 50$, so imports are $100 - 50 = 50$ units.',
      'Now, at the tariff-inclusive price: $Q_d = 80$ and $Q_s = 60$, so imports shrink to $80 - 60 = 20$ units.',
      'So, revenue is the wedge on the surviving imports: $20 \\times 20 = 400$ rupees.',
      'Check, the two triangles cost $\\frac{1}{2} \\times 20 \\times 10 = 100$ and $\\frac{1}{2} \\times 20 \\times 20 = 200$ rupees.',
      'Hence the tariff collects 400 rupees and destroys 300 rupees of surplus — chapter 5\'s arithmetic at the border.',
    ], answer: 'Revenue 400 rupees; deadweight loss 300 rupees; buyers pay the wedge.' },
    { kind: 'derivation', title: 'The Deadweight Cost of a Tariff', statement: 'The total deadweight loss of a tariff is half the wedge times the sum of the two quantity responses.', steps: [
      { label: 'Name the wedge', formula: 't = P_t - P_w', explanation: 'The tariff $t$ is the vertical gap between the tariff-inclusive price $P_t$ and the world price $P_w$.' },
      { label: 'Production-side triangle', formula: '\\frac{1}{2} \\cdot t \\cdot \\Delta Q_s', explanation: 'Home supply expands by $\\Delta Q_s$ up a rising marginal-cost curve: making units dearly at home that could be bought cheaply abroad is the first loss.' },
      { label: 'Consumption-side triangle', formula: '\\frac{1}{2} \\cdot t \\cdot \\Delta Q_d', explanation: 'Home demand contracts by $\\Delta Q_d$: the units buyers valued above the world price but below the tariff-inclusive price go unbought.' },
      { label: 'Add the triangles', formula: 'DWL = \\frac{1}{2}\\, t\\, (\\Delta Q_s + \\Delta Q_d)', explanation: 'Both triangles share the height $t$; their bases are the two quantity responses.' },
    ], result: 'The tariff\'s deadweight loss is $DWL = \\frac{1}{2}\\, t\\, (\\Delta Q_s + \\Delta Q_d)$; with the example\'s numbers, $\\frac{1}{2} \\times 20 \\times (10 + 20) = 300$ rupees.' },
    { kind: 'derivation', title: 'Where the Buyers\' Money Goes', statement: 'Every rupee of the buyers\' loss goes somewhere: to producers, to the treasury, or nowhere at all.', steps: [
      { label: 'Buyers\' loss', formula: '\\text{CS loss} = \\frac{t}{2}\\,(Q_{d1} + Q_{d2})', explanation: 'Buyers pay the wedge on every unit they still buy and lose the units between: a trapezium, here $\\frac{20}{2}(100 + 80) = 1800$.' },
      { label: 'Producers\' gain', formula: '\\text{PS gain} = \\frac{t}{2}\\,(Q_{s1} + Q_{s2})', explanation: 'Home sellers receive the wedge on every unit they still sell, net of the extra cost of the marginal ones: here $\\frac{20}{2}(50 + 60) = 1100$.' },
      { label: 'Treasury revenue', formula: 'R = t\\,(Q_{d2} - Q_{s2})', explanation: 'The wedge times the surviving import volume: $20 \\times 20 = 400$.' },
      { label: 'Check the ledger', formula: '1800 = 1100 + 400 + 300', explanation: 'The trapezium splits exactly into the producers\' trapezium, the revenue rectangle and the two triangles.' },
    ], result: 'The buyers\' loss of $1{,}800$ rupees splits into $1{,}100$ for producers, $400$ for the treasury and $300$ destroyed: a transfer plus a loss, the chapter-5 identity at the border.' },
    { kind: 'formula', name: 'Tariff revenue', latex: 'R = t \\times (Q_{d2} - Q_{s2})', note: 'the tariff per unit times the imports that survive it' },
    { kind: 'formula', name: 'Deadweight loss of a tariff', latex: 'DWL = \\frac{1}{2}\\, t\\, (\\Delta Q_s + \\Delta Q_d)', note: 'the two triangles of the wedge, chapter 5 applied at the border' },
    { kind: 'para', text: 'Tariffs are also where economics meets diplomacy, because one country\'s tariff is every exporter\'s problem. Governments therefore negotiate: a **trade agreement** is a promise to lower barriers against each other on agreed terms, and the multilateral forum where such promises are made and disputes are settled is the **World Trade Organization**, created in 1995 as the successor to the older postwar GATT, with India among its founding members. What the WTO is not is a world government: it sets no tariffs on its own. Its members negotiate, and its discipline is that each keeps the promises made to the rest.' },
    { kind: 'para', text: 'The honest cost of protection should be said plainly, because it is paid at home. The tariff\'s wedge is paid by domestic buyers: the rectangle is a transfer from Indian pockets to the Indian treasury, and the triangles are destroyed outright. Producers of the protected industry do gain, genuinely — that is the case for the policy — but the arithmetic asks whether their gain is worth the buyers\' loss plus the destruction, and answers with the two triangles. There is a quieter cost too: protected industries tend to ask for protection forever, and trading partners remember who opened the door first.' },
    { kind: 'callout', tone: 'exam', title: 'Exam-style expectations', text: 'An exam-style prompt such as "Discuss the gains and costs of globalisation for a developing economy" is marked for both columns: the gains arithmetic, the discontents including adjustment and volatility, and a policy paragraph that uses the tariff diagram rather than adjectives. Write a register, not a verdict.' },

    { kind: 'heading', text: 'The Indian Register' },
    { kind: 'para', text: 'India\'s own story is the register told at full speed. For four decades after independence, the economy ran behind high walls: licences decided who could produce what, tariffs and quotas fenced goods out, and foreign investment was tightly rationed. The walls had their reasons — young industries, self-reliance — but by 1991 the cost column had grown heavy, and a balance-of-payments crisis forced the change.' },
    { kind: 'callout', tone: 'historical', title: '1991: the doorway re-opened', text: 'In 1991, with foreign-exchange reserves covering only weeks of imports, India pledged gold reserves abroad as collateral for emergency loans, devalued the rupee, and began dismantling the licence system. Trade barriers came down in steps, many industries opened to foreign investment, and an economy that had looked inward for four decades turned toward the world. How much was choice and how much was necessity is still argued; the direction is not.' },
    { kind: 'para', text: 'What followed is usually told through services. India became one of the world\'s major exporters of software and business services — an industry the old licence maps had barely imagined — and the ideas lane found its market. But the debate never closed. Every year since, the same register is re-argued in India: more openness or more self-reliance, cheaper imports or protected farms and factories, foreign capital welcomed or watched. This book\'s honest position is the register\'s: openness creates surplus and concentrates adjustment; the political question is what to do about the second, not whether the first column exists.' },

    { kind: 'heading', text: 'Reading the Register Honestly' },
    { kind: 'para', text: 'Collect the ledger. Globalisation is not a verdict but a page of entries, and the entries are this book\'s own tools. The gains column is the surplus arithmetic of specialisation; the discontents column is the shrinking industry of lesson 10.1, the exchange-rate mechanism of lesson 10.2, and the fairness question that arithmetic cannot settle; the policy page is chapter 5\'s wedge with a border stamp. The table below enters the four crossings honestly.' },
    { kind: 'table', caption: 'The four crossings, entered honestly', head: ['Flow', 'An Indian example', 'The gain it records', 'The cost it records'], rows: [
      ['Goods', 'medicines and gems out; crude oil and machinery in', 'bigger markets for producers, cheaper inputs for buyers', 'import-competing firms shrink and adjust'],
      ['Capital', 'a foreign firm builds an Indian plant', 'funding and technology arrive without a debt', 'sudden exits move the exchange rate'],
      ['People', 'workers in the Gulf; students abroad', 'remittances, among India\'s largest inflows', 'families and skills leave home'],
      ['Ideas', 'software standards out; production know-how in', 'technology transfer, world-class methods', 'local designs must meet world competition'],
    ] },
    { kind: 'para', text: 'The next lesson is the book\'s last, and it looks the other way: not outward at the world\'s economy, but around the shelf, at the books that deepen every idea this first pass has planted. Take the register with you — every deeper book will assume you can already read it.' },

    { kind: 'quiz', title: 'Check Your Understanding', items: [
      { q: 'In the economic definition, globalisation is best described as:', options: ['the spread of a common culture and cuisine across countries', 'the growing integration of the markets for goods, capital, people and ideas across borders', 'the rise of multinational brands in every country', 'the growth of world trade in goods alone'], answer: 1, explain: 'The economic definition is about markets integrating across borders, whichever way the goods, funds, people or ideas move. Culture may follow integration, but it is not the economic content; brands are one visible symptom; and the goods lane is only one of the four crossings.' },
      { q: 'A remittance is:', options: ['a loan a foreign bank gives an Indian firm', 'money a worker abroad sends home from wages earned there', 'the revenue a government collects from a tariff', 'aid given by one government to another'], answer: 1, explain: 'A remittance is a worker\'s own wage crossing a border, and for India such inflows are among the largest single inflows of foreign money. It is not a loan and creates no repayment obligation; tariff revenue goes to the home government; and aid is a government transfer, not earned income.' },
      { q: 'In the tariff diagram, the rectangle between the world price and the tariff-inclusive price, over the surviving import volume, measures:', options: ['the deadweight loss of the tariff', 'the gain in producer surplus', 'the government\'s tariff revenue', 'the whole loss of consumer surplus'], answer: 2, explain: 'The rectangle is the wedge times the surviving imports, which is exactly what the treasury collects. The deadweight loss is the two triangles beside the rectangle; producer surplus is the trapezium under the rising home supply curve; and the buyers\' loss is the whole trapezium, of which the rectangle is only one part.' },
      { q: 'A tariff\'s two deadweight triangles exist because:', options: ['the government wastes the revenue it collects', 'home production is pushed up a rising cost curve and home consumption is cut below what buyers value', 'foreign sellers raise the world price after the tariff', 'the exchange rate moves when a tariff is imposed'], answer: 1, explain: 'One triangle is the extra cost of making at home what could be bought cheaply abroad; the other is the units buyers lose although they valued them above the world price. In the small-economy diagram the world price is taken as given, the revenue is a transfer rather than a waste, and the exchange rate does not appear in this diagram at all.' },
      { q: 'If foreign investors suddenly exit India, other things equal:', options: ['the demand for dollars rises, the rupee price of a dollar rises, and imports become dearer', 'the demand for dollars falls and the rupee appreciates', 'the exchange rate is unaffected, because capital flows are not traded in it', 'imports become cheaper as foreign sellers cut prices to keep the market'], answer: 0, explain: 'Exiting investors sell rupees and buy dollars, so dollars become dearer in rupees — the mechanism of lesson 10.2 — and dollar-priced imports cost more. The second option reverses the mechanism; the third mistakes the market, since the exchange rate is exactly where an exit first shows; and world sellers do not cut prices for one buyer.' },
    ] },

    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A country imports a chemical at a world price of $500$ rupees per kilogram and imposes a tariff of $100$ rupees per kilogram. Take domestic demand $Q_d = 300 - 0.25P$ and domestic supply $Q_s = 0.25P - 50$, with $P$ in rupees and $Q$ in kilograms per month (all assumed values). Find the tariff revenue and the total deadweight loss.', solution: [
          'Take the two prices: the world price $P_w = 500$ and the tariff-inclusive price $P_t = 500 + 100 = 600$ rupees.',
          'At $P_w = 500$: $Q_d = 300 - 125 = 175$ and $Q_s = 125 - 50 = 75$, so imports are $175 - 75 = 100$ kilograms.',
          'Now, at $P_t = 600$: $Q_d = 300 - 150 = 150$ and $Q_s = 150 - 50 = 100$, so imports shrink to $150 - 100 = 50$ kilograms.',
          'So, revenue is the wedge on the surviving imports: $100 \\times 50 = 5{,}000$ rupees.',
          'Split, the quantity responses are $\\Delta Q_s = 100 - 75 = 25$ and $\\Delta Q_d = 175 - 150 = 25$ kilograms.',
          'Hence the deadweight loss is $\\frac{1}{2} \\times 100 \\times (25 + 25) = 2{,}500$ rupees a month, beside revenue of 5,000 rupees.',
        ], answer: 'Revenue ₹5,000 per month; deadweight loss ₹2,500 per month.' },
        { q: 'Take the rupee-dollar rate as 83 rupees per dollar, and suppose a sudden exit of foreign capital slides it to 87 (both assumed values). An importer buys a machine part priced at $10. What happens to its rupee cost? What happens to an exporter earning $1{,}000$ dollars? Which lesson\'s mechanism is at work?', solution: [
          'Take the before-cost: $10 \\times 83 = 830$ rupees, and the after-cost: $10 \\times 87 = 870$ rupees.',
          'So, the part is dearer by $870 - 830 = 40$ rupees, a rise of $\\frac{40}{830} \\approx 4.8\%$.',
          'Now, the exporter\'s receipts: $1{,}000 \\times 83 = 83{,}000$ rupees before and $1{,}000 \\times 87 = 87{,}000$ after.',
          'Check, both move by the same proportion, about $4.8\%$, in opposite directions of fortune.',
          'Hence the exit squeezes the importer and rewards the exporter through the exchange rate — the mechanism of lesson 10.2, reached through the capital lane of this lesson.',
        ], answer: 'The part rises ₹40 (about 4.8%); the exporter gains ₹4,000 (about 4.8%).' },
        { q: 'A worker in the Gulf sends home $200 a month (an assumed value). Explain, step by step, why this raises the family\'s purchasing power and the local shopkeeper\'s income, why no repayment is owed, and which of the four crossings the flow belongs to.', solution: [
          'Take the remittance as the worker\'s own wage, earned abroad and converted into rupees at the ruling rate.',
          'Now, the family\'s purchasing power rises by the rupee value of $200, although the family produced nothing new for the home market that month.',
          'So, when the family spends at local shops, the shopkeeper\'s income rises, and her spending raises someone else\'s — the spending rounds of the government\'s ledger chapter.',
          'Check, unlike a foreign loan nothing must be repaid: the inflow is earned income, not borrowed money.',
          'Hence a remittance is the people lane\'s return flow — people crossed out, and their wages cross back.',
        ], answer: 'A remittance is earned income returning home; it raises local incomes through spending and creates no debt.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Dev can produce 12 kilograms of rice or 6 kilograms of tea in a day; Shyam can produce 4 kilograms of rice or 8 kilograms of tea (assumed values). Who has the comparative advantage in tea, what band of prices makes trade in tea mutually beneficial, and who gains what if 1 kilogram of tea trades for 1 kilogram of rice?', solution: [
          'Take opportunity costs in rice per kilogram of tea: Dev gives up $\\frac{12}{6} = 2$ kilograms of rice; Shyam gives up $\\frac{4}{8} = 0.5$ kilograms of rice.',
          'So, Shyam is the cheaper tea-maker, and Dev has the comparative advantage in rice.',
          'Now, trade in tea pays both when the price lies strictly between the two costs: between 0.5 and 2 kilograms of rice per kilogram of tea.',
          'Check the deal at 1: Dev buys 6 kilograms of tea for 6 kilograms of rice, against a home cost of $6 \\times 2 = 12$ — he saves 6 kilograms of rice.',
          'Also, Shyam buys 4 kilograms of rice for 4 kilograms of tea, against a home cost of $2 \\times 4 = 8$ kilograms — he saves 4 kilograms of tea.',
          'Hence both gain at any price inside the band, and at one-for-one Dev gains 6 kilograms of rice a day and Shyam 4 kilograms of tea.',
        ], answer: 'Shyam has the comparative advantage in tea; the band is 0.5–2 kg of rice per kg of tea; at 1:1 Dev saves 6 kg of rice and Shyam saves 4 kg of tea a day.' },
        { q: 'Revisit the lesson\'s schedules: demand $Q_d = 200 - P$ and supply $Q_s = P/2$, but now with a world price of 80 rupees and a tariff of 20 rupees (all assumed). Compute the buyers\' loss, the producers\' gain, the revenue and the deadweight loss, and check that the split balances.', solution: [
          'Take the two prices: $P_w = 80$ and $P_t = 80 + 20 = 100$ rupees.',
          'At $P_w$: $Q_d = 200 - 80 = 120$ and $Q_s = 40$, so imports are $80$ units.',
          'Now, at $P_t$: $Q_d = 100$ and $Q_s = 50$, so imports shrink to $50$ units.',
          'So, the buyers\' loss is the trapezium $\\frac{20}{2}(120 + 100) = 2{,}200$ rupees.',
          'Split, the producers\' gain is $\\frac{20}{2}(40 + 50) = 900$ rupees and the revenue is $20 \\times 50 = 1{,}000$ rupees.',
          'Check, the deadweight remainder is $2{,}200 - 900 - 1{,}000 = 300$ rupees, and the triangles agree: $\\frac{1}{2} \\times 20 \\times (10 + 20) = 300$.',
          'Hence the buyers\' loss splits exactly into transfer plus destruction, to the rupee.',
        ], answer: 'Buyers lose ₹2,200; producers gain ₹900; revenue ₹1,000; deadweight loss ₹300.' },
        { q: 'Domestic buyers purchase 3.2 million pairs of shoes a year at the world price, domestic makers supply 0.8 million, and a tariff of 40 rupees a pair raises domestic supply to 1.2 million and cuts purchases to 2.8 million (all illustrative). Compute the buyers\' loss, the producers\' gain, the revenue and the deadweight loss — and state the fairness point in one sentence.', solution: [
          'Take the responses: $\\Delta Q_s = 1.2 - 0.8 = 0.4$ and $\\Delta Q_d = 3.2 - 2.8 = 0.4$ million pairs.',
          'So, the buyers\' loss is the trapezium $\\frac{40}{2}(3.2 + 2.8) = 120$ million rupees.',
          'Split, the producers\' gain is $\\frac{40}{2}(0.8 + 1.2) = 40$ million rupees.',
          'Now, surviving imports are $2.8 - 1.2 = 1.6$ million pairs, so the revenue is $40 \\times 1.6 = 64$ million rupees.',
          'Check, the deadweight remainder is $120 - 40 - 64 = 16$ million rupees, and the triangles agree: $\\frac{1}{2} \\times 40 \\times 0.8 = 16$.',
          'Hence the fairness point: the producers\' gain is concentrated while the buyers\' loss, three times larger, is spread thin across millions — which is why the case for protection is argued loudly and the case against it, barely.',
        ], answer: 'Buyers lose ₹120 m; producers gain ₹40 m; revenue ₹64 m; deadweight loss ₹16 m.', figures: [
          { caption: 'The buyers\' loss of ₹120 million splits three ways: a ₹40 million producer gain, ₹64 million of tariff revenue, and a ₹16 million deadweight loss destroyed outright.', svg: '<svg viewBox="0 0 640 190" width="100%" role="img" aria-label="A bar splitting the buyers\' loss of 120 million rupees into producer gain, tariff revenue and deadweight loss" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="95" width="186.7" height="40" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><rect x="226.7" y="95" width="298.7" height="40" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><rect x="525.3" y="95" width="74.7" height="40" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/><text x="133" y="80" font-size="10.5" fill="#1e293b" text-anchor="middle">producer gain ₹40 m</text><text x="376" y="80" font-size="10.5" fill="#1e293b" text-anchor="middle">tariff revenue ₹64 m</text><text x="563" y="80" font-size="10.5" fill="#1e293b" text-anchor="middle">deadweight loss ₹16 m</text><line x1="563" y1="84" x2="563" y2="93" stroke="#dc2626" stroke-width="1.4"/><text x="320" y="158" font-size="11" fill="#1e293b" text-anchor="middle">the buyers\' loss of ₹120 million, split three ways</text></svg>' },
        ] },
      ] },
    ] },
  ],
}

const lesson4: Lesson = {
  id: 'fecon-the-shelfs-doorway-map',
  number: '10.4',
  title: 'The Shelf’s Doorway Map',
  concepts: [
    'the ten-station arc',
    'the shelf map of sibling books',
    'what a first pass is',
    'the doorway table',
    'gains from specialization recalled',
    'the spending identity recalled',
    'the standing honesty of the shelf',
  ],
  objectives: [
    'State each of the book\'s ten chapters as a one-line idea',
    'Name the sibling book that deepens each chapter and say what it adds',
    'Choose the next book to open from an unfinished question',
    'Define a first pass and explain why every deeper book assumes one',
    'Recompute the gains from specialization and the spending identity from memory',
  ],
  prerequisites: ['fecon-society-and-the-three-questions', 'fecon-the-long-run-question'],
  blocks: [
    {
      kind: 'para',
      text: 'A closing chapter owes its reader three things: an honest recall of the road, a clear view of the country around it, and a firm next step — then a plain statement of how much you now know. Nothing here is new; it is machinery you already own, assembled once more, at speed, and pointed outward.',
    },
    {
      kind: 'para',
      text: 'One caution: a capstone is not a summary lecture, and this one will not re-teach chapters you have already read. It does what a mapmaker does at a survey\'s end — fixes the shapes drawn, names the neighbouring territories, marks the roads that leave from here. The roads are the point. This book ends by opening.',
    },
    { kind: 'heading', text: 'The Arc Recalled In One Honest Page' },
    {
      kind: 'para',
      text: 'Walk the spine once, from its head. One hard fact began it — wants are unlimited, resources are not — and the three questions every society must answer: what, how, for whom. Choice brought its shadow price, opportunity cost, the value of the best alternative forgone. Then the model craft: the production possibility frontier, which turns scarcity into a visible boundary and cost into a visible slope. Demand and supply followed, with the clearing price, the single number that coordinates millions of strangers. Elasticity made responsiveness a ratio; the surplus ledger put a test beneath the market — do the gains survive the arithmetic? — and where they did not, there was market failure: externalities, public goods, market power. Chapter 6 closed the half with the firm, its costs and structures, from perfect competition to monopoly.',
    },
    {
      kind: 'para',
      text: 'At Chapter 7 the camera pulled back. GDP assembled the circular flow into one headline; inflation and unemployment became the twin worries; money and banking explained the ledger the system runs on; the government\'s ledger added taxes, deficits and the two policy levers; and trade closed the ring — the opening chapters\' cost logic, stretched across borders, with nations as the choosing agents. The figure below fixes all ten stations on one spine; redraw it from memory, as the cheapest revision you will ever do.',
    },
    {
      kind: 'figure',
      caption: 'The arc as a spine: ten chapters from scarcity to trade, each node carrying its one-line idea. The brackets mark the halves — Chapters 1 to 6 build the agent and its markets, Chapters 7 to 10 the economy as a whole — and the spine runs on past the last node into the shelf.',
      svg: '<svg viewBox="0 0 1040 300" width="100%" role="img" aria-label="Timeline of the ten chapters from scarcity to trade, with brackets grouping chapters one to six and seven to ten" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="1040" height="300" fill="#ffffff"/><line x1="55" y1="150" x2="989" y2="150" stroke="#2563eb" stroke-width="3"/><polygon points="1003,150 987,143 987,157" fill="#2563eb"/><g stroke="#d97706" stroke-width="1.5"><line x1="100" y1="121" x2="100" y2="136"/><line x1="286" y1="121" x2="286" y2="136"/><line x1="472" y1="121" x2="472" y2="136"/><line x1="658" y1="121" x2="658" y2="136"/><line x1="844" y1="121" x2="844" y2="136"/><line x1="193" y1="165" x2="193" y2="180"/><line x1="379" y1="165" x2="379" y2="180"/><line x1="565" y1="165" x2="565" y2="180"/><line x1="751" y1="165" x2="751" y2="180"/><line x1="937" y1="165" x2="937" y2="180"/></g><g fill="#2563eb"><circle cx="100" cy="150" r="13"/><circle cx="193" cy="150" r="13"/><circle cx="286" cy="150" r="13"/><circle cx="379" cy="150" r="13"/><circle cx="472" cy="150" r="13"/><circle cx="565" cy="150" r="13"/><circle cx="658" cy="150" r="13"/><circle cx="751" cy="150" r="13"/><circle cx="844" cy="150" r="13"/><circle cx="937" cy="150" r="13"/></g><g font-family="Helvetica, Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle"><text x="100" y="154.5">1</text><text x="193" y="154.5">2</text><text x="286" y="154.5">3</text><text x="379" y="154.5">4</text><text x="472" y="154.5">5</text><text x="565" y="154.5">6</text><text x="658" y="154.5">7</text><text x="751" y="154.5">8</text><text x="844" y="154.5">9</text><text x="937" y="154.5">10</text></g><g font-family="Helvetica, Arial, sans-serif" text-anchor="middle"><text x="100" y="80" font-size="11" font-weight="bold" fill="#334155">Ch 1</text><text x="100" y="96" font-size="11.5" fill="#1e293b">scarcity, choice and</text><text x="100" y="112" font-size="11.5" fill="#1e293b">the three questions</text><text x="286" y="80" font-size="11" font-weight="bold" fill="#334155">Ch 3</text><text x="286" y="96" font-size="11.5" fill="#1e293b">demand, supply and</text><text x="286" y="112" font-size="11.5" fill="#1e293b">the clearing price</text><text x="472" y="80" font-size="11" font-weight="bold" fill="#334155">Ch 5</text><text x="472" y="96" font-size="11.5" fill="#1e293b">the surplus ledger</text><text x="472" y="112" font-size="11.5" fill="#1e293b">and market failure</text><text x="658" y="80" font-size="11" font-weight="bold" fill="#334155">Ch 7</text><text x="658" y="96" font-size="11.5" fill="#1e293b">GDP and the</text><text x="658" y="112" font-size="11.5" fill="#1e293b">macro economy</text><text x="844" y="80" font-size="11" font-weight="bold" fill="#334155">Ch 9</text><text x="844" y="96" font-size="11.5" fill="#1e293b">the government\'s</text><text x="844" y="112" font-size="11.5" fill="#1e293b">ledger</text><text x="193" y="196" font-size="11" font-weight="bold" fill="#334155">Ch 2</text><text x="193" y="212" font-size="11.5" fill="#1e293b">the model craft</text><text x="193" y="228" font-size="11.5" fill="#1e293b">and the frontier</text><text x="379" y="196" font-size="11" font-weight="bold" fill="#334155">Ch 4</text><text x="379" y="212" font-size="11.5" fill="#1e293b">elasticities of</text><text x="379" y="228" font-size="11.5" fill="#1e293b">demand and supply</text><text x="565" y="196" font-size="11" font-weight="bold" fill="#334155">Ch 6</text><text x="565" y="212" font-size="11.5" fill="#1e293b">the firm and</text><text x="565" y="228" font-size="11.5" fill="#1e293b">its structures</text><text x="751" y="196" font-size="11" font-weight="bold" fill="#334155">Ch 8</text><text x="751" y="212" font-size="11.5" fill="#1e293b">money and</text><text x="751" y="228" font-size="11.5" fill="#1e293b">banking</text><text x="937" y="196" font-size="11" font-weight="bold" fill="#334155">Ch 10</text><text x="937" y="212" font-size="11.5" fill="#1e293b">trade and</text><text x="937" y="228" font-size="11.5" fill="#1e293b">the doorway</text></g><g stroke="#d97706" stroke-width="1.6"><line x1="100" y1="246" x2="565" y2="246"/><line x1="100" y1="238" x2="100" y2="246"/><line x1="565" y1="238" x2="565" y2="246"/><line x1="658" y1="246" x2="937" y2="246"/><line x1="658" y1="238" x2="658" y2="246"/><line x1="937" y1="238" x2="937" y2="246"/></g><g font-family="Helvetica, Arial, sans-serif" font-size="11" fill="#334155" text-anchor="middle"><text x="332" y="266">Chs 1–6: the agent and its markets</text><text x="797" y="266">Chs 7–10: the economy as a whole</text></g></svg>',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'Scarcity, choice and the three questions.',
        'The model craft and the frontier.',
        'Demand, supply and the clearing price.',
        'Elasticities of demand and supply.',
        'The surplus ledger and market failure.',
        'The firm and its structures.',
        'GDP and the macro economy.',
        'Money and banking.',
        'The government\'s ledger.',
        'Trade and the doorway.',
      ],
    },
    {
      kind: 'para',
      text: 'Two through-lines run down that spine. First: every chapter answers the same founding question — how do agents with finite resources coordinate without a central planner? The market\'s answer is the price, the government\'s answer is the ledger, the world\'s answer is trade. Second: every model here was knowingly a first pass — stated in its simplest true form, the deeper mathematics, institutions and evidence deferred. That second line is what this lesson is about, because every deferral has an address.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'How The Shelf Got Its Split',
      text: 'Alfred Marshall\'s *Principles of Economics* (1890) organised the discipline around markets and prices; John Maynard Keynes\'s *General Theory* (1936) forced a second register — output as a whole, policy to steady it. Textbooks split the subject into microeconomics and macroeconomics, and the shelf still carries that architecture.',
    },
    { kind: 'heading', text: 'Where Each Idea Deepens: The Shelf Around The Book' },
    {
      kind: 'para',
      text: 'This book is the first book of the Economics, Commerce and Finance shelf, and that shelf is built like a hall with rooms around it: each room a sibling book, each owning one register in full. **Microeconomics** owns the intermediate theory: the consumer and producer taken deeper — utility, demand curves built up from choice, the full family of cost curves — and the market structures of Chapter 6 solved to the end. **Macroeconomics** owns the twin worries, growth and policy in full: what Chapters 7 and 9 sketched, with the models, dynamics and policy debate completed.',
    },
    {
      kind: 'para',
      text: '**Banking and the finance books** own the financial system — the balance sheets beneath the money chapter, from commercial banking and credit creation to money markets and central-bank operations. **Business Studies and the management books** own the enterprise side: the firm of Chapter 6 as a living organisation — people, plans, marketing, accounts — rather than a cost structure. **Statistics for Economics and Econometrics** own the measurement side: every number this book had to assume — an elasticity, a multiplier, a slope — they ask what the data say, and with what confidence.',
    },
    {
      kind: 'para',
      text: '**Behavioural Economics** owns the critique of the whole rational-agent arc. Chapters 1 to 6 quietly assumed a chooser who computes, compares and maximises; Behavioural Economics tests that chooser against experiments and finds a human — biased, habit-bound, sometimes wise. **International Economics and Development Economics** own the trade and growth registers: the trade chapter\'s cost logic extended to exchange rates, trade policy and agreements, and the long-run question you have already met — why some economies grow rich while others stay poor — given a book of its own. **Public Economics** owns the government\'s deep register: taxation designed rather than levied, public goods and externalities in full, the ledger audited line by line.',
    },
    {
      kind: 'para',
      text: 'The figure below draws the hall. This book sits at the centre not because it ranks first — no room outranks another — but because it is the room every other room assumes. Each arrow is labelled with the register the sibling deepens, and every arrow points outward, foundation to deepening. Read the map that way round: you stand at the centre, and the arrows point away from you.',
    },
    {
      kind: 'figure',
      caption: 'The shelf map: Foundation Economics at the centre, the eight sibling books around it, each arrow labelled with the register it deepens. Every arrow points outward — the siblings do the deepening, the centre supplies the foundation — and no room outranks another.',
      svg: '<svg viewBox="0 0 1040 720" width="100%" role="img" aria-label="Shelf map with Foundation Economics at the centre and eight sibling books around it" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="1040" height="720" fill="#ffffff"/><g stroke="#d97706" stroke-width="2.5"><line x1="520" y1="300" x2="520" y2="110"/><line x1="520" y1="410" x2="520" y2="614"/><line x1="400" y1="355" x2="268" y2="355"/><line x1="640" y1="355" x2="772" y2="355"/><line x1="415" y1="306" x2="351" y2="210"/><line x1="625" y1="306" x2="693" y2="204"/><line x1="415" y1="404" x2="346" y2="516"/><line x1="625" y1="404" x2="694" y2="516"/></g><g fill="#d97706"><polygon points="520,98 514,111 526,111"/><polygon points="520,620 514,607 526,607"/><polygon points="262,355 275,349 275,361"/><polygon points="778,355 765,349 765,361"/><polygon points="344,200 355,207 347,213"/><polygon points="696,200 694,213 685,207"/><polygon points="344,522 346,509 355,514"/><polygon points="696,522 685,514 694,509"/></g><g font-family="Helvetica, Arial, sans-serif" font-size="11.5" fill="#334155"><text x="532" y="190">the trade &amp; growth</text><text x="532" y="204">registers</text><text x="532" y="498">the enterprise</text><text x="532" y="512">side</text><text x="330" y="326" text-anchor="middle">the behavioural</text><text x="330" y="340" text-anchor="middle">critique</text><text x="710" y="326" text-anchor="middle">the financial</text><text x="710" y="340" text-anchor="middle">system</text><text x="270" y="225" text-anchor="middle">consumer &amp; producer</text><text x="270" y="239" text-anchor="middle">theory; structures</text><text x="770" y="225" text-anchor="middle">twin worries,</text><text x="770" y="239" text-anchor="middle">growth &amp; policy</text><text x="270" y="468" text-anchor="middle">the government\'s</text><text x="270" y="482" text-anchor="middle">deep register</text><text x="770" y="468" text-anchor="middle">the measurement</text><text x="770" y="482" text-anchor="middle">side</text></g><g fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"><rect x="400" y="20" width="240" height="74" rx="8"/><rect x="700" y="120" width="240" height="74" rx="8"/><rect x="780" y="318" width="240" height="74" rx="8"/><rect x="700" y="526" width="240" height="74" rx="8"/><rect x="400" y="626" width="240" height="74" rx="8"/><rect x="100" y="526" width="240" height="74" rx="8"/><rect x="20" y="318" width="240" height="74" rx="8"/><rect x="100" y="120" width="240" height="74" rx="8"/></g><g font-family="Helvetica, Arial, sans-serif"><text x="520" y="44" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">International &amp;</text><text x="520" y="60" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Development Economics</text><text x="520" y="80" text-anchor="middle" font-size="11" fill="#334155">deepens Ch 10</text><text x="820" y="152" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Macroeconomics</text><text x="820" y="174" text-anchor="middle" font-size="11" fill="#334155">deepens Chs 7 &amp; 9</text><text x="900" y="350" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Banking &amp; Finance Books</text><text x="900" y="372" text-anchor="middle" font-size="11" fill="#334155">deepens Ch 8</text><text x="820" y="550" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Statistics &amp;</text><text x="820" y="566" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Econometrics</text><text x="820" y="586" text-anchor="middle" font-size="11" fill="#334155">deepens every chapter</text><text x="520" y="650" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Business Studies &amp;</text><text x="520" y="666" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Management Books</text><text x="520" y="686" text-anchor="middle" font-size="11" fill="#334155">deepens Ch 6</text><text x="220" y="558" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Public Economics</text><text x="220" y="580" text-anchor="middle" font-size="11" fill="#334155">deepens Chs 5 &amp; 9</text><text x="140" y="350" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Behavioural Economics</text><text x="140" y="372" text-anchor="middle" font-size="11" fill="#334155">critiques the whole arc</text><text x="220" y="152" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Microeconomics</text><text x="220" y="174" text-anchor="middle" font-size="11" fill="#334155">deepens Chs 1–6</text></g><rect x="400" y="300" width="240" height="110" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2.5"/><g font-family="Helvetica, Arial, sans-serif"><text x="520" y="338" text-anchor="middle" font-size="15.5" font-weight="bold" fill="#1e293b">Foundation Economics</text><text x="520" y="360" text-anchor="middle" font-size="11.5" fill="#334155">the first pass of every core idea</text><text x="520" y="378" text-anchor="middle" font-size="11.5" fill="#334155">Chapters 1–10</text></g></svg>',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Map Is Not A Ladder',
      text: 'The shelf is a hall, not a staircase: no book is above another; each sibling owns one register. And Behavioural Economics is not a refutation for day one — the critique presupposes the rational model it criticises, which is why it comes after, not instead.',
    },
    { kind: 'heading', text: 'The First Pass, Defined' },
    {
      kind: 'para',
      text: 'It is time to name exactly what kind of book you have finished.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'A First Pass',
      text: 'A treatment of a subject is said to be a *first pass* if it states every core idea once, in its simplest true form, with every deeper register deferred to a book that owns it. Thus, this book: all ten stations present, every depth deferred.',
    },
    {
      kind: 'para',
      text: 'For example, take five questions this book left open, each with its address on the shelf:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'What happens when the chooser is not rational — Behavioural Economics.',
        'How a policy rate reaches street-level credit — the banking and finance books.',
        'Is the elasticity we assumed really 0.5 — Statistics for Economics and Econometrics.',
        'Why do some economies stay poor for generations — Development Economics.',
        'What should a government provide, and at what price — Public Economics.',
      ],
    },
    {
      kind: 'para',
      text: 'Notice what the definition claims, and what it does not. It claims completeness of ideas: nothing on the shelf is a mystery at the level of one honest sentence. It does not claim depth: each register above is a book, not a paragraph — and the paragraph you hold is that book\'s floor, not its ceiling.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Every Deep Book Assumes This One',
      text: 'Open Microeconomics and it does not re-derive opportunity cost — it uses it. Open Macroeconomics and GDP is assumed almost at once. The siblings are written for readers who have finished a first pass, which is now you. The door opens outward, and from the inside.',
    },
    { kind: 'heading', text: 'Two Worked Recalls' },
    {
      kind: 'para',
      text: 'A map is fixed best by walking two roads across it. Both problems below are pure recall, but each crosses several chapters at once — exactly what the next book you open will do from page one.',
    },
    {
      kind: 'example',
      title: 'Island A can land 12 tonnes of fish a week or grow 6 of grain; Island B can land 4 of fish or grow 8. Each splits its week half and half. Who should specialise, and what do the weekly totals gain?',
      steps: [
        'Setup: A lands 12 of fish or grows 6 of grain; B lands 4 or grows 8; both split the week half and half.',
        'Compute costs: on A, one tonne of fish costs $6/12 = 0.5$ tonne of grain; on B it costs $8/4 = 2$ tonnes.',
        'Compare: A is the cheaper fisher; and a tonne of grain costs A $12/6 = 2$ tonnes of fish but B only $4/8 = 0.5$, so B is the cheaper grower.',
        'Baseline totals: A lands 6 and grows 3; B lands 2 and grows 4; together 8 tonnes of fish and 7 of grain.',
        'Specialise: A lands 12 of fish; B grows 8 of grain.',
        'Hence output rises by $12 - 8 = 4$ tonnes of fish and $8 - 7 = 1$ of grain, with no extra hours worked.',
      ],
      answer: 'Island A specialises in fish, Island B in grain; weekly totals rise from 8 to 12 tonnes of fish and from 7 to 8 tonnes of grain.',
    },
    {
      kind: 'derivation',
      title: 'The Gains From Full Specialization',
      statement: 'Coast can land $a_F$ tonnes of fish a week or grow $a_G$ of grain; Ridge can land $b_F$ or grow $b_G$. Each splits the week half and half; we show that full-time specialization onto the good each is absolutely better at raises both totals.',
      steps: [
        {
          label: 'Write the half-time baseline',
          formula: 'F_0 = \\frac{a_F + b_F}{2}, \\qquad G_0 = \\frac{a_G + b_G}{2}',
          explanation: 'half a week on each good halves each output; the totals simply add.',
        },
        {
          label: 'Write the specialization',
          formula: 'F_1 = a_F, \\qquad G_1 = b_G',
          explanation: 'Coast, better at fish, fishes all week; Ridge, better at grain, grows grain all week.',
        },
        {
          label: 'Subtract',
          formula: 'G_F = \\frac{a_F - b_F}{2}, \\qquad G_G = \\frac{b_G - a_G}{2}',
          explanation: 'the weekly gain in each good is half the absolute gap between the two producers.',
        },
        {
          label: 'Check the signs',
          formula: 'a_F > b_F \ \\text{and} \ b_G > a_G \ \\Rightarrow \ G_F > 0, \ G_G > 0',
          explanation: 'when each producer holds the absolute advantage in its own good, both gains are positive — no exchange is even needed for totals to rise.',
        },
      ],
      result: 'Specialization raises weekly totals by $G_F = \\frac{a_F - b_F}{2}$ tonnes of fish and $G_G = \\frac{b_G - a_G}{2}$ of grain. The subtler case — one producer better at both goods, gains arriving only through exchange at a price between the two opportunity costs — is the first proof International Economics builds.',
    },
    {
      kind: 'para',
      text: 'Now the macro register, in one run.',
    },
    {
      kind: 'example',
      title: 'Consumption 120, investment 35, government spending 50, exports 40, imports 45 — all in billion units a year. What is GDP?',
      steps: [
        'Setup: take $C = 120$, $I = 35$, $G = 50$, $X = 40$ and $M = 45$, in billion units per year.',
        'Recall the identity: $Y = C + I + G + (X - M)$.',
        'Substitute: $Y = 120 + 35 + 50 + (40 - 45)$.',
        'So, $Y = 205 - 5 = 200$ billion units.',
        'Hence the headline: GDP is 200 billion units for the year.',
      ],
      answer: 'GDP is 200 billion units per year.',
    },
    {
      kind: 'derivation',
      title: 'The Spending Identity From The Circular Flow',
      statement: 'Every unit of spending on domestic output becomes someone\'s domestic income. We reassemble the circular flow into one line.',
      steps: [
        {
          label: 'Start at spending',
          formula: 'S = C + I + G + X',
          explanation: 'only four buyers spend on domestic output: households, firms, government, abroad.',
        },
        {
          label: 'Strike off imports',
          formula: 'S = C + I + G + X - M',
          explanation: 'home outlays of $M$ buy foreign output and never become domestic income.',
        },
        {
          label: 'Close the circle',
          formula: 'Y = C + I + G + (X - M)',
          explanation: 'spending on domestic output is earned as domestic income — the two totals are one number.',
        },
      ],
      result: '$Y = C + I + G + (X - M)$ — the identity behind every GDP headline; Macroeconomics gives each term behaviour and a time path, the arithmetic unchanged.',
    },
    {
      kind: 'para',
      text: 'Three recall cards to keep cold; each is used, unchanged, by the book that deepens its chapter.',
    },
    {
      kind: 'formula',
      name: 'Opportunity cost of X in terms of Y',
      latex: '\\text{OC}(X) = \\frac{\\Delta Y \\text{ forgone}}{\\Delta X \\text{ gained}}',
      note: 'the price of every choice in this book; Microeconomics generalises it into constrained optimisation.',
    },
    {
      kind: 'formula',
      name: 'Price elasticity of demand',
      latex: 'E_d = \\frac{\\%\\Delta Q_d}{\\%\\Delta P}',
      note: 'recall it cold; Statistics for Economics estimates it from data.',
    },
    {
      kind: 'formula',
      name: 'The spending identity',
      latex: 'Y = C + I + G + (X - M)',
      note: 'the macro economy in one line; Macroeconomics puts prices and time back into it.',
    },
    { kind: 'heading', text: 'Your Next Step Made Concrete: The Doorway Table' },
    {
      kind: 'para',
      text: 'Here is the lesson\'s central deliverable. Find the row whose unfinished question is yours; the third column names the book to open next. The rule underneath is simple: the question you still have is the address of your next book.',
    },
    {
      kind: 'table',
      caption: 'The doorway table: each chapter of this book, and the sibling book that deepens it.',
      head: ['Chapter', 'One-line idea', 'Open next', 'What that book adds'],
      rows: [
        ['Ch 1', 'Scarcity, choice, the three questions', 'Microeconomics', 'choice theory in full; Behavioural questions the chooser'],
        ['Ch 2', 'The model craft and the frontier', 'Microeconomics', 'utility and cost curves; constrained choice solved properly'],
        ['Ch 3', 'Demand, supply, the clearing price', 'Microeconomics', 'price theory through to general equilibrium'],
        ['Ch 4', 'Elasticities', 'Statistics for Economics', 'how elasticities are estimated, with confidence'],
        ['Ch 5', 'The surplus ledger, market failure', 'Public Economics', 'externalities and public goods in full'],
        ['Ch 6', 'The firm and its structures', 'Microeconomics', 'market structures solved; Business Studies takes the firm as enterprise'],
        ['Ch 7', 'GDP and the macro economy', 'Macroeconomics', 'growth, cycles and the twin worries with full models'],
        ['Ch 8', 'Money and banking', 'The banking and finance books', 'the financial system: balance sheets, credit, central-bank operations'],
        ['Ch 9', 'The government\'s ledger', 'Public Economics', 'tax design and fiscal policy; Macroeconomics completes the policy side'],
        ['Ch 10', 'Trade and the doorway', 'International Economics', 'trade policy and exchange; Development Economics takes growth'],
      ],
    },
    {
      kind: 'para',
      text: 'Two books cut across every row and sit outside the table. Statistics for Economics and Econometrics measures all ten chapters — any claim asserted here with an assumed number, that book estimates from data. Behavioural Economics is the standing critique of the arc, sharpest against Chapters 1 to 6, where the rational chooser did the work. Use the table as a doorway, not a syllabus: open one room at a time, the one your unanswered question points to.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style Synthesis',
      text: 'Exam-style synthesis questions mix registers in one item: a tariff (trade) may be asked for its winners and losers (the surplus ledger), then for how you would measure the effect (econometrics). Practise the triage: name the register, then deploy the tool.',
    },
    { kind: 'heading', text: 'The Standing Honesty Of The Shelf' },
    {
      kind: 'para',
      text: 'So, the closing statement. This book was the first pass of every core idea of economics — no more, and that was its whole point. It did not teach the subject entire; it taught the subject\'s shape, once, honestly. The shelf\'s standing honesty is that every deep book assumes precisely what you now hold: the ten stations, the through-lines, the recall cards, the habit of asking which register a question lives in. You are not at the end of economics — you are at the end of its beginning, the only place a first book should leave a reader.',
    },
    {
      kind: 'para',
      text: 'Trade was this chapter\'s doorway out of a single economy; this lesson redraws it as the doorway out of a single book. The spine points onward, and you choose the road by the question: the chooser\'s question to Microeconomics, the measurement question to Statistics for Economics and Econometrics, the money question to the banking and finance books, the enterprise question to Business Studies, the policy question to Public Economics, the growth question to Development Economics, the critique to Behavioural Economics. Scarcity set you walking in Chapter 1; it has not been repealed, and never will be — the first fact of the subject, and the last. Walk on.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Scarcity',
          def: 'the standing condition that finite resources cannot meet all wants at once; the fact that makes economics exist.',
        },
        {
          term: 'Opportunity cost',
          def: 'the value of the best alternative forgone when a choice is made; the true price of any decision.',
        },
        {
          term: 'Production possibility frontier',
          def: 'the boundary curve showing the maximum combinations of two goods an economy can produce with given resources and craft.',
        },
        {
          term: 'Market-clearing price',
          def: 'the price at which quantity demanded equals quantity supplied, so the market holds neither surplus nor shortage.',
        },
        {
          term: 'Elasticity',
          def: 'the percentage change in one variable divided by the percentage change in another; the measure of responsiveness.',
        },
        {
          term: 'Market failure',
          def: 'a setting where a market\'s own equilibrium fails the surplus-ledger test: externalities, public goods, market power.',
        },
        {
          term: 'Gross domestic product',
          def: 'the market value of all final goods and services produced within a country\'s borders in a period.',
        },
        {
          term: 'Comparative advantage',
          def: 'the ability to produce a good at a lower opportunity cost than another producer; the engine of specialization and trade.',
        },
        {
          term: 'First pass',
          def: 'a complete statement of every core idea of a subject in its simplest true form, with every deeper register deferred to the book that owns it.',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Which ordering states the book\'s arc correctly?',
          options: [
            'price → scarcity → GDP → trade → money',
            'scarcity → choice and opportunity cost → the clearing price → the macro economy → trade',
            'trade → the clearing price → scarcity → GDP → money',
            'elasticity → scarcity → the frontier → the government\'s ledger → money',
          ],
          answer: 1,
          explain:
            'The arc opens at scarcity and closes at trade; between them, cost comes before price, price before aggregates. Option (a) puts price before the problem it solves, (c) runs backwards, and (d) starts mid-arc and never reaches trade.',
        },
        {
          q: 'How does a central bank\'s policy rate reach the commercial banks and then the streets? Which sibling book owns that question in full?',
          options: [
            'Microeconomics',
            'The banking and finance books',
            'Public Economics',
            'Statistics for Economics and Econometrics',
          ],
          answer: 1,
          explain:
            'A policy rate\'s journey — central bank to commercial banks to credit and prices — is the financial system\'s register, owned by the banking and finance books. Microeconomics owns price theory, Public Economics taxation and provision, Econometrics measurement; none runs the plumbing.',
        },
        {
          q: 'This book is best described as …',
          options: [
            'a complete treatment of microeconomics only',
            'a first pass: every core idea once, in its simplest true form, deeper registers deferred',
            'an examination summary with worked tricks',
            'a history of economic thought from Marshall to Keynes',
          ],
          answer: 1,
          explain:
            'By this lesson\'s definition, completeness is of ideas, not depth: the book is not micro-only (Chapters 7 to 10 are macro and trade), not a tricks summary, and not a history — Marshall and Keynes appeared only to explain the shelf\'s architecture.',
        },
        {
          q: 'Which sibling book owns the critique of the rational-agent arc of Chapters 1 to 6?',
          options: [
            'Statistics for Economics and Econometrics',
            'Behavioural Economics',
            'Business Studies and the management books',
            'International Economics',
          ],
          answer: 1,
          explain:
            'Behavioural Economics owns the critique of the rational chooser that carried Chapters 1 to 6. Econometrics measures claims, Business Studies takes the firm as an enterprise, International Economics takes trade — only Behavioural makes rationality its central question.',
        },
        {
          q: 'Nation P sacrifices 4 tonnes of rice per car; Nation Q sacrifices 2. Who has the lower opportunity cost in cars?',
          options: [
            'Nation P',
            'Nation Q',
            'Both face the same opportunity cost',
            'No comparison is possible from these facts',
          ],
          answer: 1,
          explain:
            'A car costs Q 2 tonnes of rice against P\'s 4, so Q is the cheaper car-maker; P\'s advantage lies in rice, at 0.25 of a car per tonne against Q\'s 0.5. The costs differ, so equal-cost fails; both facts are given, so no-comparison fails.',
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
              q: 'A village\'s land can grow 40 tonnes of wheat in a season, or 20 tonnes of maize, or any combination on the straight line between. Find the opportunity cost of one tonne of maize, and of one tonne of wheat.',
              solution: [
                'Take the two endpoints: 40 tonnes of wheat or 20 tonnes of maize, on a straight line.',
                'Moving fully from wheat to maize gives up 40 tonnes of wheat to gain 20 of maize.',
                'So, one tonne of maize costs $40 \\div 20 = 2$ tonnes of wheat.',
                'Reverse the move: giving up 20 tonnes of maize gains 40 of wheat, so one tonne of wheat costs $20 \\div 40 = 0.5$ tonne of maize.',
                'Hence the two costs are reciprocals, and $2 \\times 0.5 = 1$ checks the arithmetic.',
              ],
              answer: 'one tonne of maize costs 2 tonnes of wheat; one tonne of wheat costs half a tonne of maize.',
            },
            {
              q: 'A bus operator raises fares from 50 units to 60 units; weekly ridership falls from 200 to 180. Compute the price elasticity of demand by the simple percentage method, and state what happens to fare revenue.',
              solution: [
                'Take the percentage changes on the original values: ridership falls by 20 of 200, which is $10\\%$.',
                'The fare rises by 10 of 50, which is $20\\%$.',
                'So, $E_d = -10\\% \\div 20\\% = -0.5$, and demand is inelastic.',
                'Check revenue: $50 \\times 200 = 10{,}000$ before and $60 \\times 180 = 10{,}800$ after — it rises, as inelastic demand promises.',
                'Hence $|E_d| = 0.5$.',
              ],
              answer: '$E_d = -0.5$; demand is inelastic and fare revenue rises from 10,000 to 10,800 units.',
            },
            {
              q: 'Name the sibling book that owns each unfinished question in full. (i) How does a firm with market power set its price when products differ? (ii) Why do some economies stay poor for generations? (iii) Would three cities\' fare data settle whether riders really respond to price?',
              solution: [
                'Split each question by its register.',
                '(i) Pricing under market power is intermediate price theory: Microeconomics.',
                '(ii) Long-run stagnation is the growth register: Development Economics.',
                '(iii) The causal size of a response is a measurement question: Statistics for Economics and Econometrics.',
                'Hence the triage rule: name the register first, then open the book that owns it.',
              ],
              answer: 'Microeconomics; Development Economics; Statistics for Economics and Econometrics.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Coast can land 15 tonnes of fish a week or grow 5 tonnes of grain; Ridge can land 3 tonnes of fish or grow 6 tonnes of grain. Each now splits its week half and half. Who should specialise in what, and by how much does full specialization raise each weekly total?',
              solution: [
                'Take opportunity costs first: on Coast a tonne of fish costs $5/15 = 1/3$ tonne of grain, and on Ridge it costs $6/3 = 2$ tonnes, so Coast is the cheaper fisher.',
                'Check grain: a tonne costs Coast $15/5 = 3$ tonnes of fish but costs Ridge only $3/6 = 0.5$, so Ridge is the cheaper grower.',
                'Now, the half-time baseline: Coast lands 7.5 and grows 2.5; Ridge lands 1.5 and grows 3 — together 9 tonnes of fish and 5.5 of grain.',
                'Specialise: Coast lands 15 tonnes of fish; Ridge grows 6 tonnes of grain.',
                'Hence the gains are $15 - 9 = 6$ tonnes of fish and $6 - 5.5 = 0.5$ tonne of grain a week, as the bars below show on one scale.',
              ],
              answer: 'Coast specialises in fish, Ridge in grain; weekly output rises by 6 tonnes of fish and 0.5 tonne of grain.',
              figures: [
                {
                  caption: 'Weekly output before and after specialization, on one scale: fish rises from 9 to 15 tonnes and grain from 5.5 to 6, with no extra hours worked.',
                  svg: '<svg viewBox="0 0 360 216" width="100%" role="img" aria-label="Bar chart of weekly fish and grain output before and after specialization" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="360" height="216" fill="#ffffff"/><line x1="20" y1="170" x2="340" y2="170" stroke="#1e293b" stroke-width="1.5"/><rect x="40" y="98" width="36" height="72" fill="#2563eb"/><rect x="86" y="126" width="36" height="44" fill="#64748b"/><rect x="240" y="50" width="36" height="120" fill="#2563eb"/><rect x="286" y="122" width="36" height="48" fill="#64748b"/><g font-family="Helvetica, Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#1e293b" text-anchor="middle"><text x="58" y="92">9</text><text x="104" y="120">5.5</text><text x="258" y="44">15</text><text x="304" y="116">6</text></g><g font-family="Helvetica, Arial, sans-serif" font-size="10.5" fill="#334155" text-anchor="middle"><text x="58" y="185">fish</text><text x="104" y="185">grain</text><text x="258" y="185">fish</text><text x="304" y="185">grain</text></g><g font-family="Helvetica, Arial, sans-serif" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle"><text x="81" y="203">half-time mix</text><text x="281" y="203">full specialisation</text></g><text x="180" y="16" font-family="Helvetica, Arial, sans-serif" font-size="10.5" fill="#334155" text-anchor="middle">tonnes per week, one scale</text></svg>',
                },
              ],
            },
            {
              q: 'An economy reports consumption 90, investment 25, government spending 40, exports 15 and imports 30, all in billion units a year. Compute GDP by the spending identity, then recompute it with imports at 45 and all else equal, and explain why the fall equals the extra imports.',
              solution: [
                'Recall the identity: $Y = C + I + G + (X - M)$.',
                'Substitute: $Y = 90 + 25 + 40 + (15 - 30) = 155 - 15 = 140$.',
                'Now, with imports at 45: $Y = 90 + 25 + 40 + (15 - 45) = 155 - 30 = 125$.',
                'The fall is $140 - 125 = 15$, exactly the extra 15 of imports, because that spending buys foreign output and never becomes domestic income.',
                'Hence the bars below: home spending of 170, less the 30 that leaks abroad, leaves Y at 140.',
              ],
              answer: 'GDP is 140 billion units; it falls to 125 billion units — a fall of 15, equal to the extra imports.',
              figures: [
                {
                  caption: 'The spending identity as a picture: home spending of 170 (C + I + G + X), less the 30 that leaks to foreign producers, leaves domestic output Y at 140.',
                  svg: '<svg viewBox="0 0 360 196" width="100%" role="img" aria-label="Bar chart of spending identity components adding to GDP of 140" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="360" height="196" fill="#ffffff"/><text x="180" y="16" font-family="Helvetica, Arial, sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">Y = 90 + 25 + 40 + 15 − 30 = 140</text><line x1="20" y1="170" x2="340" y2="170" stroke="#1e293b" stroke-width="1.5"/><rect x="30" y="89" width="34" height="81" fill="#2563eb"/><rect x="75" y="147.5" width="34" height="22.5" fill="#64748b"/><rect x="120" y="134" width="34" height="36" fill="#334155"/><rect x="165" y="156.5" width="34" height="13.5" fill="#2563eb"/><rect x="210" y="143" width="34" height="27" fill="#dc2626"/><rect x="290" y="44" width="34" height="126" fill="#7c3aed"/><g font-family="Helvetica, Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#1e293b" text-anchor="middle"><text x="47" y="83">90</text><text x="92" y="141">25</text><text x="137" y="128">40</text><text x="182" y="150">15</text><text x="227" y="137">−30</text><text x="307" y="38">140</text></g><g font-family="Helvetica, Arial, sans-serif" font-size="10.5" fill="#334155" text-anchor="middle"><text x="47" y="184">C</text><text x="92" y="184">I</text><text x="137" y="184">G</text><text x="182" y="184">X</text><text x="227" y="184">M</text><text x="307" y="184">Y</text></g></svg>',
                },
              ],
            },
            {
              q: 'A city raises metro fares by 10%; a year later, ridership is down 4%. (i) Compute the fare elasticity. (ii) Name the two sibling books that own the two halves of the question. (iii) Add one line on what Behavioural Economics would ask.',
              solution: [
                'Take the ratio of percentage changes: $E_d = -4\\% \\div 10\\% = -0.4$, so demand is inelastic and fare revenue rises.',
                'Split the question: why riders respond at all is price theory, Microeconomics; how large the true response is, once a year of other events has passed, is measurement, Statistics for Economics and Econometrics.',
                'Behavioural Economics would ask whether the response was chosen: habit, monthly passes and default routes can hold riders even when the price says leave.',
                'Hence $E_d = -0.4$, with the why in micro and the how much in econometrics.',
              ],
              answer: '$E_d = -0.4$; the why belongs to Microeconomics, the how much to Statistics for Economics and Econometrics.',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter10: Chapter = {
  number: 10,
  slug: 'trade-and-the-doorway',
  title: 'Trade and the Doorway',
  summary:
    'Comparative advantage as the trade logic\u2019s first pass — the baker-and-brewer arithmetic; the exchange-rate idea named; globalisation\u2019s register told with its gains and its discontents priced honestly; and the doorway map of the shelf\u2019s deep books.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4],
}
