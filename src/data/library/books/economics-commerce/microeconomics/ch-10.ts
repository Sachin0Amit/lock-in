import type { Chapter, Lesson } from '../../../types'

/**
 * Microeconomics — Chapter 10: Market Failure and Information
 *
 * LESSONS WRITTEN: 10.1 Externalities Priced, 10.2 Public Goods and Riders, 10.3 The Lemons Named, 10.4 The Remedy Register, 10.5 ASK THE EXPERTS: Congesting Pricing, 10.6 IN THE NEWS: The Case for Toll Roads
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'micro-externalities-priced',
  number: '10.1',
  title: 'Externalities Priced',
  concepts: [
    'Externality',
    'Marginal external cost',
    'Marginal social cost',
    'Deadweight loss of over-production',
    'Positive externality and under-provision',
    'Pigouvian tax',
    'Corrective subsidy',
  ],
  objectives: [
    'Define an externality formally and classify negative and positive spillovers from production and consumption',
    'Compute the private and the socially efficient quantity for linear demand and cost curves carrying a per-unit external cost or benefit',
    'Compute the deadweight-loss triangle of over-production and of under-provision',
    'Verify numerically that a corrective tax or subsidy equal to the external margin restores the efficient quantity',
  ],
  prerequisites: ['micro-the-welfare-theorems'],
  blocks: [
    {
      kind: 'para',
      text: 'The welfare theorems of the prerequisite lesson carry a quiet condition: every cost and every benefit must travel through a price. A steel plant\'s coal contract prices the coal; the smoke it looses on a neighbour\'s laundry appears on no invoice. That gap between what a transaction does and what it charges for is a market failure, and this chapter prices the failures, starting with the oldest one: the externality.',
    },
    {
      kind: 'para',
      text: 'The treatment is arithmetic. We define the externality formally, solve a steel market numerically — private equilibrium, efficient equilibrium, deadweight loss — then work the positive twin, in which bees and orchards raise each other\'s output without billing each other, and finally price both spillovers with the corrective tax and the corrective subsidy. The foundation book gave externalities a first pass; here every number is derived as an assumed working value.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The Fine Print of the Theorem',
      text: 'The First Welfare Theorem does not fail when smoke goes unpriced — its hypothesis does. The theorem presumes every preference and technology is mediated by a market; an externality is exactly a cost or benefit no market carries. The cure is not to abandon prices but to complete them: create the missing price. This lesson computes it.',
    },
    { kind: 'heading', text: 'The Formal Definition of an Externality' },
    {
      kind: 'para',
      text: 'Every transaction names two parties, buyer and seller, and the price registers every effect of the exchange on those two. But production reaches further than contracts: the workshop\'s smoke settles on neighbours, a stranger\'s vaccination lowers your fever risk, an orchard\'s blossom feeds a beekeeper\'s bees. When such an effect is real and no payment for it passes through any market, the price system carries incomplete information.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Externality',
      text: 'An externality is said to be present when a production or consumption activity imposes a cost, or confers a benefit, on a party who is neither the buyer nor the seller of that activity, and no compensation for the effect is paid through any market. Thus, if each unit carries an unpriced cost of $MEC$ rupees, $MSC = MPC + MEC$; if it carries an unpriced benefit of $MEB$ rupees, $MSB = MPB + MEB$.',
    },
    {
      kind: 'para',
      text: 'The sign belongs to the spillover, not to the activity\'s worth. A negative externality imposes an unpriced cost — smoke is a true cost of making steel, borne by people who bought nothing. A positive externality confers an unpriced benefit — hives pollinate trees the beekeeper does not own. Either sign can sit on production or consumption; this lesson works the two production cases numerically. For example,',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'A workshop\'s smoke drifts onto a neighbour\'s drying laundry and lungs — a cost of production that never reaches the workshop\'s cost sheet: a negative production externality.',
        'An orchard grows beside an apiary: bees pollinate the trees, blossom feeds the bees, each firm\'s output raising the other\'s with no invoice either way — a positive production externality running both ways.',
        'A flu jab protects the taker and, by breaking one link in transmission, the strangers around — a positive consumption externality; its negative twin is loud music through a thin wall.',
      ],
    },
    {
      kind: 'para',
      text: 'Why does the market not fix this by itself? Because the damaged or benefited party holds no ticket. Clean air has no owner to send the plant a bill; pollination has no seller to invoice the orchard. No property right means no trade, and no trade means no price. Private agents optimise against the curves they can see, and the spillover stays off the ledger.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Pigou, Meade and the Bees',
      text: 'Arthur Pigou\'s The Economics of Welfare (1920) built the corrective tax that now carries his name. James Meade\'s 1952 paper made the orchard and the apiary the standard parable: the beekeeper is paid for honey but not for pollination, so hives are too few. Steven Cheung\'s 1973 reply, The Fable of the Bees, found real beekeepers and growers writing pollination contracts — a reminder that a missing market is an empirical question. The arithmetic stands either way.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Externality', def: 'An unpriced cost or benefit of production or consumption falling on a party outside the transaction causing it.' },
        { term: 'Negative externality', def: 'A spillover imposing an unpriced cost, so $MSC > MPC$ and the market over-produces.' },
        { term: 'Positive externality', def: 'A spillover conferring an unpriced benefit, so $MSB > MPB$ and the market under-provides.' },
        { term: 'Marginal external cost (MEC)', def: 'The damage one more unit imposes on outsiders, per unit — the assumed ₹15 per tonne of smoke here.' },
        { term: 'Marginal external benefit (MEB)', def: 'The benefit one more unit confers on outsiders, per unit — the assumed ₹20 of fruit per hive here.' },
        { term: 'Marginal social cost (MSC)', def: 'The full marginal cost of one more unit to everyone: $MSC = MPC + MEC$.' },
        { term: 'Marginal social benefit (MSB)', def: 'The full marginal value of one more unit to everyone: $MSB = MPB + MEB$.' },
      ],
    },
    { kind: 'heading', text: 'The Core Case: Smoke from a Steel Plant' },
    {
      kind: 'para',
      text: 'Set the stage with three straight lines, all assumed working values. Steel sells competitively at demand $P = 100 - Q$, with $P$ in rupees per tonne and $Q$ in tonnes per week. The industry supply curve, which under competition is its private marginal cost curve, is $P = 20 + Q$. Third line: each tonne of smoke inflicts an assumed ₹15 of damage downwind, constant at every output.',
    },
    {
      kind: 'equation',
      latex: 'P_D = 100 - Q \\qquad MPC = 20 + Q \\qquad MEC = 15',
      note: '₹ per tonne; $Q$ in tonnes per week; the ₹15 damage is an assumed constant.',
    },
    {
      kind: 'example',
      title: 'The private equilibrium of the steel market',
      steps: [
        'The market clears where the price buyers pay equals the private marginal cost sellers face: $20 + Q = 100 - Q$.',
        'Collect terms: $2Q = 80$, so $Q = 40$ tonnes per week.',
        'Substitute back: $P = 100 - 40 = 60$; check the cost side agrees, $20 + 40 = 60$.',
        'Hence the uncontrolled market settles at 40 tonnes per week, sold at ₹60 per tonne.',
      ],
      answer: 'Private equilibrium: $Q = 40$ tonnes per week at ₹60 per tonne.',
    },
    {
      kind: 'para',
      text: 'That equilibrium is privately rational and socially wrong. The smoke does not vanish because nobody bills it; it lands on third parties as soiled laundry and clinic visits. A planner counting every rupee adds the assumed ₹15 per tonne to the industry\'s curve and gets $MSC = MPC + MEC = 35 + Q$. The market equates demand with $20 + Q$; efficiency demands demand against $35 + Q$.',
    },
    {
      kind: 'derivation',
      title: 'The Efficient Quantity Under a Constant External Cost',
      statement: 'Derive the efficient weekly output of steel when each tonne carries an assumed external cost of ₹15.',
      steps: [
        { label: 'Write the social cost curve', formula: 'MSC = MPC + MEC = (20 + Q) + 15 = 35 + Q', explanation: 'society pays what the plant pays plus what the neighbours pay.' },
        { label: 'Set demand equal to social cost', formula: '35 + Q = 100 - Q', explanation: 'the last tonne is efficient exactly when its value equals its full cost to everyone.' },
        { label: 'Solve for quantity', formula: '2Q = 65 \\Rightarrow Q^* = 32.5', explanation: 'the efficient output is 32.5 tonnes per week, below the private 40.' },
        { label: 'Find the price', formula: 'P^* = 100 - 32.5 = 67.5', explanation: 'buyers value the 32.5th tonne at exactly its social cost, $35 + 32.5$.' },
      ],
      result: 'The efficient point is $Q^* = 32.5$ tonnes per week at $P^* = 67.5$ rupees — 7.5 below the private outcome.',
    },
    {
      kind: 'para',
      text: 'Every tonne between the two quantities should never have been made: for any $Q$ in that range, buyers\' value $100 - Q$ is smaller than the cost imposed on everyone, $35 + Q$. Producing those tonnes destroys surplus — and the destroyed amount is a triangle, literally, in the figure below.',
    },
    {
      kind: 'example',
      title: 'The deadweight loss of the uncontrolled steel market',
      steps: [
        'Only the tonnes beyond efficiency matter, from $Q^* = 32.5$ up to the private $Q_P = 40$.',
        'Take the last one: at $Q = 40$ the social cost is $35 + 40 = 75$ while buyers value it at $100 - 40 = 60$ — the 40th tonne destroys ₹15 of value.',
        'Check the efficient margin: at $Q = 32.5$ cost and value both equal ₹67.5, so the net loss there is zero.',
        'So, the loss per tonne shrinks linearly from ₹15 to ₹0 across the 7.5 excess tonnes.',
        'Hence the total loss is the triangle $\\frac{1}{2} \\times 15 \\times 7.5 = 56.25$ rupees per week.',
      ],
      answer: 'DWL = ½ × 15 × 7.5 = ₹56.25 per week.',
    },
    {
      kind: 'figure',
      caption: 'The steel market with its unpriced smoke. Demand (teal) crosses private marginal cost (green) at A — 40 tonnes at ₹60 — but adding the assumed ₹15 per tonne of smoke damage lifts the cost curve to the social one (red), which demand meets at B — 32.5 tonnes at ₹67.5. The cost curves run ₹15 apart at every output (capped arrow), so over the 7.5 excess tonnes that gap encloses the shaded deadweight-loss triangle: ½ × 15 × 7.5 = ₹56.25 per week.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 420" width="100%" role="img" aria-label="Negative externality: demand crosses private marginal cost at 40 tonnes and social marginal cost at 32.5 tonnes; the shaded triangle between the two outputs is the deadweight loss of 56.25 rupees per week"><rect x="0" y="0" width="680" height="420" fill="#ffffff"/><line x1="70" y1="30" x2="520" y2="228" stroke="#334155" stroke-width="2.4"/><line x1="70" y1="294" x2="520" y2="96" stroke="#64748b" stroke-width="2.4"/><line x1="70" y1="244.5" x2="520" y2="46.5" stroke="#dc2626" stroke-width="2.4"/><polygon points="313.75,137.25 370,162 370,112.5" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4"/><g stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"><line x1="313.75" y1="137.25" x2="313.75" y2="360"/><line x1="370" y1="162" x2="370" y2="360"/><line x1="70" y1="137.25" x2="313.75" y2="137.25"/><line x1="70" y1="162" x2="370" y2="162"/></g><g stroke="#1e293b" stroke-width="1.6"><line x1="70" y1="360" x2="532" y2="360"/><line x1="70" y1="360" x2="70" y2="26"/></g><g stroke="#1e293b" stroke-width="1.2"><line x1="66" y1="30" x2="70" y2="30"/><line x1="66" y1="137.25" x2="70" y2="137.25"/><line x1="66" y1="162" x2="70" y2="162"/><line x1="66" y1="244.5" x2="70" y2="244.5"/><line x1="66" y1="294" x2="70" y2="294"/><line x1="313.75" y1="360" x2="313.75" y2="364"/><line x1="370" y1="360" x2="370" y2="364"/></g><g stroke="#dc2626" stroke-width="1.4"><line x1="250" y1="167.5" x2="250" y2="212.5"/><line x1="245.5" y1="167.5" x2="254.5" y2="167.5"/><line x1="245.5" y1="212.5" x2="254.5" y2="212.5"/></g><line x1="388" y1="202" x2="373" y2="170" stroke="#7c3aed" stroke-width="1.2"/><circle cx="313.75" cy="137.25" r="4" fill="#2563eb" stroke="#ffffff" stroke-width="1.2"/><circle cx="370" cy="162" r="4" fill="#1e293b" stroke="#ffffff" stroke-width="1.2"/><g font-family="inherit" font-size="10.5" fill="#1e293b"><text x="62" y="34" text-anchor="end">100</text><text x="62" y="141" text-anchor="end">67.5</text><text x="62" y="166" text-anchor="end">60</text><text x="62" y="248.5" text-anchor="end">35</text><text x="62" y="298" text-anchor="end">20</text><text x="63" y="378" text-anchor="end">0</text><text x="313.75" y="378" text-anchor="middle">32.5</text><text x="370" y="378" text-anchor="middle">40</text></g><g font-family="inherit" font-size="10.5"><text x="528" y="45" fill="#dc2626" font-weight="600">Social MC (MSC)</text><text x="528" y="59" fill="#dc2626">P = 35 + Q</text><text x="528" y="93" fill="#64748b" font-weight="600">Private MC (MPC)</text><text x="528" y="107" fill="#64748b">P = 20 + Q</text><text x="528" y="229" fill="#334155" font-weight="600">Demand (MSB)</text><text x="528" y="243" fill="#334155">P = 100 − Q</text></g><text x="242" y="206" text-anchor="end" font-family="inherit" font-size="10.5" fill="#dc2626" font-weight="600" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">MEC = ₹15</text><g font-family="inherit" font-size="10.5" fill="#dc2626" font-weight="600" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"><text x="392" y="200">DWL</text><text x="392" y="214">= ₹56.25</text></g><g font-family="inherit" font-size="11" font-weight="700" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"><text x="350" y="191" fill="#1e293b">A</text><text x="291" y="142" fill="#2563eb">B</text></g><text x="300" y="400" text-anchor="middle" font-family="inherit" font-size="12" fill="#1e293b" font-weight="600">Q (tonnes of steel per week)</text><text x="26" y="195" text-anchor="middle" transform="rotate(-90 26 195)" font-family="inherit" font-size="12" fill="#1e293b" font-weight="600">P (₹ per tonne)</text></svg>',
    },
    {
      kind: 'para',
      text: 'Read the diagram in three moves. Point A is where the market stops: demand crosses the private cost curve at 40 tonnes and ₹60. Point B is where the planner stops: demand crosses the social curve at 32.5 tonnes and ₹67.5. The cost curves run parallel, ₹15 apart at every output — the capped arrow marks that marginal external cost — so the over-production wedge closes in a shaded triangle of height 15 and base 7.5: ₹56.25 of burnt surplus per week.',
    },
    {
      kind: 'table',
      caption: 'The steel market with and without its smoke',
      head: ['Outcome', 'Equilibrium condition', 'Q (tonnes per week)', 'P (₹ per tonne)'],
      rows: [
        ['Private (the market)', 'demand meets MPC: 20 + Q = 100 − Q', '40', '60'],
        ['Efficient (the planner)', 'demand meets MSC: 35 + Q = 100 − Q', '32.5', '67.5'],
        ['Gap', 'over-production of steel', '7.5 tonnes', '7.5'],
      ],
    },
    {
      kind: 'formula',
      name: 'Deadweight loss of a negative externality',
      latex: 'DWL = \\frac{1}{2} \\times MEC \\times (Q_P - Q^*)',
      note: 'constant external cost per unit: the height is the external margin, the base the excess output.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'What the ₹56.25 Is Not',
      text: 'It is not the total smoke damage. At the private output damage runs 15 × 40 = ₹600 per week; even at the efficient output, 15 × 32.5 = ₹487.5. Damage on the first 32.5 tonnes is covered by the surplus they create; only the damage on the 7.5 tonnes that should never have been made is pure loss. Examiners test exactly this.',
    },
    { kind: 'heading', text: 'The Positive Twin: Bees and Orchards' },
    {
      kind: 'para',
      text: 'Meade\'s parable becomes an economy. An orchard rents beehives competitively: beekeepers supply at $P = 20 + Q$, the orchard\'s private willingness to pay is $P = 80 - Q$, in rupees per hive per season. Real apiaries and orchards spill benefits both ways — bees pollinate, blossoms feed bees — but we model one direction, hives helping fruit; the reverse is the same arithmetic backwards. Assumed value: each hive raises fruit revenue by ₹20, and no contract covers it.',
    },
    {
      kind: 'equation',
      latex: 'MPB = 80 - Q \\qquad MC = 20 + Q \\qquad MEB = 20',
      note: '₹ per hive per season; the ₹20 fruit gain is an assumed value.',
    },
    {
      kind: 'example',
      title: 'The private optimum of the hive market',
      steps: [
        'The orchard rents hives until private willingness to pay meets the rental price: $80 - Q = 20 + Q$.',
        'So $2Q = 60$ and $Q = 30$ hives, at $P = 80 - 30 = 50$ rupees.',
        'Check the seller side: the beekeeper\'s marginal cost at 30 hives is $20 + 30 = 50$, the same figure.',
        'Hence the market left alone delivers 30 hives per season at ₹50 each.',
      ],
      answer: 'Private optimum: 30 hives per season at ₹50 per hive.',
    },
    {
      kind: 'para',
      text: 'The fruit gain never enters that bargain — exactly the failure. A hive is worth hosting the moment its total value covers the bees\' cost, so the social demand curve sits ₹20 above the private one everywhere: $MSB = MPB + MEB = 100 - Q$. The market stops where $80 - Q$ meets supply; society wants the crossing of $100 - Q$ with the same supply.',
    },
    {
      kind: 'derivation',
      title: 'The Social Optimum of the Hive Market',
      statement: 'Derive the efficient number of hives when each carries an assumed external benefit of ₹20.',
      steps: [
        { label: 'Lift the demand curve', formula: 'MSB = MPB + MEB = (80 - Q) + 20 = 100 - Q', explanation: 'the orchard\'s payment and the unpriced fruit gain are both real outputs of a hive.' },
        { label: 'Set social benefit equal to cost', formula: '100 - Q = 20 + Q', explanation: 'keep a hive exactly when its total value covers the bees\' cost.' },
        { label: 'Solve', formula: '2Q = 80 \\Rightarrow Q^* = 40', explanation: 'the efficient number of hives is 40 per season.' },
        { label: 'Find the hive price', formula: 'P^* = 20 + 40 = 60', explanation: 'the marginal hive costs ₹60, which is also its worth at the efficient point.' },
        { label: 'Measure the shortfall', formula: 'Q^* - Q_P = 40 - 30 = 10', explanation: 'the market alone stops 10 hives short.' },
      ],
      result: 'Efficiency calls for 40 hives at a hive cost of ₹60; unaided the market runs only 30 — an under-provision of 10 per season.',
    },
    {
      kind: 'figure',
      caption: 'The hive market with its unpriced pollination. Private demand (green) crosses supply (teal) at A — 30 hives at ₹50 — while social demand, lifted by the assumed ₹20 fruit gain per hive (red), crosses supply at B — 40 hives at ₹60. The shaded triangle between the two quantities — height ₹20, base 10 hives — is the surplus lost to under-provision: ½ × 20 × 10 = ₹100 per season.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 420" width="100%" role="img" aria-label="Positive externality: private demand crosses supply at 30 hives while social demand crosses supply at 40 hives; the shaded triangle between the two quantities is the welfare loss of 100 rupees per season"><rect x="0" y="0" width="680" height="420" fill="#ffffff"/><line x1="70" y1="30" x2="520" y2="228" stroke="#dc2626" stroke-width="2.4"/><line x1="70" y1="96" x2="520" y2="294" stroke="#64748b" stroke-width="2.4"/><line x1="70" y1="294" x2="520" y2="96" stroke="#334155" stroke-width="2.4"/><polygon points="295,195 295,129 370,162" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4"/><g stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"><line x1="295" y1="195" x2="295" y2="360"/><line x1="370" y1="162" x2="370" y2="360"/><line x1="70" y1="195" x2="295" y2="195"/><line x1="70" y1="162" x2="370" y2="162"/><line x1="70" y1="129" x2="295" y2="129"/></g><g stroke="#1e293b" stroke-width="1.6"><line x1="70" y1="360" x2="532" y2="360"/><line x1="70" y1="360" x2="70" y2="26"/></g><g stroke="#1e293b" stroke-width="1.2"><line x1="66" y1="30" x2="70" y2="30"/><line x1="66" y1="96" x2="70" y2="96"/><line x1="66" y1="129" x2="70" y2="129"/><line x1="66" y1="162" x2="70" y2="162"/><line x1="66" y1="195" x2="70" y2="195"/><line x1="66" y1="294" x2="70" y2="294"/><line x1="295" y1="360" x2="295" y2="364"/><line x1="370" y1="360" x2="370" y2="364"/></g><circle cx="295" cy="195" r="4" fill="#1e293b" stroke="#ffffff" stroke-width="1.2"/><circle cx="370" cy="162" r="4" fill="#2563eb" stroke="#ffffff" stroke-width="1.2"/><g font-family="inherit" font-size="10.5" fill="#1e293b"><text x="62" y="34" text-anchor="end">100</text><text x="62" y="100" text-anchor="end">80</text><text x="62" y="133" text-anchor="end">70</text><text x="62" y="166" text-anchor="end">60</text><text x="62" y="199" text-anchor="end">50</text><text x="62" y="298" text-anchor="end">20</text><text x="63" y="378" text-anchor="end">0</text><text x="295" y="378" text-anchor="middle">30</text><text x="370" y="378" text-anchor="middle">40</text></g><g font-family="inherit" font-size="10.5"><text x="528" y="233" fill="#dc2626" font-weight="600">Social demand (MSB)</text><text x="528" y="247" fill="#dc2626">P = 100 − Q</text><text x="528" y="93" fill="#334155" font-weight="600">Supply (MC)</text><text x="528" y="107" fill="#334155">P = 20 + Q</text><text x="528" y="289" fill="#64748b" font-weight="600">Private demand (MPB)</text><text x="528" y="303" fill="#64748b">P = 80 − Q</text></g><text x="291" y="158" text-anchor="end" font-family="inherit" font-size="10.5" fill="#dc2626" font-weight="600" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">MEB = ₹20</text><g font-family="inherit" font-size="10.5" fill="#dc2626" font-weight="600" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"><text x="318" y="158" text-anchor="middle">DWL</text><text x="318" y="172" text-anchor="middle">= ₹100</text></g><g font-family="inherit" font-size="11" font-weight="700" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"><text x="305" y="215" fill="#1e293b">A</text><text x="379" y="152" fill="#2563eb">B</text></g><text x="300" y="400" text-anchor="middle" font-family="inherit" font-size="12" fill="#1e293b" font-weight="600">Q (hives per season)</text><text x="26" y="195" text-anchor="middle" transform="rotate(-90 26 195)" font-family="inherit" font-size="12" fill="#1e293b" font-weight="600">P (₹ per hive)</text></svg>',
    },
    {
      kind: 'para',
      text: 'In the figure, point A is the market\'s choice — private demand meets supply at 30 hives and ₹50 — and point B the planner\'s — social demand, the private curve lifted by ₹20, meets supply at 40 hives and ₹60. The shaded wedge is 20 rupees tall and 10 hives wide: the surplus the missing payment leaves on the table.',
    },
    {
      kind: 'example',
      title: 'The welfare triangle of under-provision',
      steps: [
        'Each hive between 30 and 40 adds net value $(100 - Q) - (20 + Q) = 80 - 2Q$ rupees to the economy.',
        'Take the 31st: $80 - 2 \\times 30 = 20$ — it creates ₹20 more value than it costs.',
        'Check the last one: at $Q = 40$ the net value is $80 - 80 = 0$.',
        'So, net value fades linearly from ₹20 to ₹0 across the 10 missing hives.',
        'Hence the lost surplus is $\\frac{1}{2} \\times 20 \\times 10 = 100$ rupees per season.',
      ],
      answer: 'Under-provision costs ½ × 20 × 10 = ₹100 per season.',
    },
    {
      kind: 'formula',
      name: 'Welfare loss of a positive externality',
      latex: 'DWL = \\frac{1}{2} \\times MEB \\times (Q^* - Q_P)',
      note: 'constant external benefit per unit; the order reverses because the market under-produces.',
    },
    {
      kind: 'para',
      text: 'The two cases are one theorem in two signs. Output is efficient where marginal social benefit meets marginal social cost; the market equates the private ones. Understated cost means overshoot, as with smoke; understated benefit means shortfall, as with pollination. Either way the loss is a triangle with height the external margin and base the quantity gap.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One Wedge, Two Signs',
      text: 'Do not memorise the policy as too much or too little. Memorise the wedge: private curve against social curve. Ignore a cost and the agent produces past efficiency; ignore a benefit and the agent stops short. The triangle formula is identical — only the side of the efficient quantity changes.',
    },
    { kind: 'heading', text: 'Pricing the Spillover: Corrective Taxes and Subsidies' },
    {
      kind: 'para',
      text: 'The diagnosis prescribes the cure. If the plant ignores ₹15 of cost per tonne, charge it ₹15; if the orchard ignores ₹20 of benefit per hive, pay the ₹20 on its behalf. Pigou\'s instruments do not argue with the decision-maker; they re-price the ignored margin until her private optimum lands on the social one. The arithmetic is a verification, not a new model.',
    },
    {
      kind: 'derivation',
      title: 'A Corrective Tax Restores the Efficient Output',
      statement: 'Show that a tax of ₹15 per tonne moves the steel market from 40 tonnes to the efficient 32.5, and split the price.',
      steps: [
        { label: 'Add the tax to the cost curve', formula: 'MC_{tax} = MPC + t = 20 + Q + t', explanation: 'to the plant a per-tonne tax is just another marginal cost.' },
        { label: 'Set the tax equal to the external cost', formula: 't = MEC = 15', explanation: 'with this choice the plant\'s new curve is exactly the social one, $35 + Q$.' },
        { label: 'Solve the taxed market', formula: '35 + Q = 100 - Q \\Rightarrow Q = 32.5', explanation: 'the plant now stops precisely where society wants it to stop.' },
        { label: 'Split the price', formula: 'P_b = 67.5, \\quad P_s = 67.5 - 15 = 52.5', explanation: 'buyers pay ₹67.5, the plant keeps ₹52.5, and the ₹15 difference is the smoke damage per tonne.' },
        { label: 'Collect the revenue', formula: 'T = 15 \\times 32.5 = 487.5', explanation: '₹487.5 per week flows to the state — a transfer, not a loss.' },
      ],
      result: 'A tax of ₹15 per tonne delivers the efficient $Q^* = 32.5$: buyers pay ₹67.5, the plant keeps ₹52.5, and the ₹56.25 weekly loss is eliminated.',
    },
    {
      kind: 'para',
      text: 'The welfare accounting deserves one careful sentence. The ₹487.5 the tax collects is a transfer — from buyers and plant to the state — not a loss; the surplus recovered is exactly the ₹56.25 triangle. One caveat: if raising public funds distorts other markets, the optimal tax shrinks below the external cost — a second-best problem beyond this lesson.',
    },
    {
      kind: 'example',
      title: 'Verifying the corrective subsidy in the hive market',
      steps: [
        'Pay the orchard ₹20 per hive hosted: willingness to pay becomes $(80 - Q) + 20 = 100 - Q$, exactly the social demand curve.',
        'Solve the subsidised market: $100 - Q = 20 + Q$ gives $Q = 40$ hives, the efficient number.',
        'The beekeeper receives $100 - 40 = 60$ rupees per hive; the orchard pays $60 - 20 = 40$ out of pocket.',
        'Check: the beekeeper\'s marginal cost at 40 hives is $20 + 40 = 60$, the gross price received.',
        'The outlay is $20 \\times 40 = 800$ rupees per season — a transfer — and the ₹100 triangle is recovered.',
      ],
      answer: 'A subsidy of ₹20 per hive restores the efficient 40 hives: beekeeper receives ₹60, orchard pays ₹40 net.',
    },
    {
      kind: 'formula',
      name: 'Pigouvian instrument sizes',
      latex: 't^* = MEC \\qquad s^* = MEB',
      note: 'the tax equals the marginal external cost, the subsidy the marginal external benefit; flat margins and linear curves land exactly on the efficient quantity.',
    },
    {
      kind: 'para',
      text: 'Economists call the result internalisation: the external margin is folded back into the private ledger, through the price system rather than around it. A tax is not the only route — the parties could bargain, merge, or trade permits, and the bargaining question Coase made famous returns later in this book. Here the price arithmetic is complete.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style Drill',
      text: 'University and UGC NET pattern questions hand you a demand curve, a private cost curve and an external margin, then ask for four numbers: private quantity, efficient quantity, the triangle, the instrument size. Work them in that order and guard the traps: quoting total damage for the marginal external cost; counting tax revenue as welfare gain; shifting demand when a cost externality belongs on supply; forgetting the half in the triangle. This lesson\'s numbers — 40, 32.5, 56.25, 15 — rehearse all four.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Corrective (Pigouvian) tax', def: 'A per-unit tax equal to the marginal external cost, making the polluter face the social cost curve.' },
        { term: 'Corrective (Pigouvian) subsidy', def: 'A per-unit payment equal to the marginal external benefit, making the agent face the social benefit curve.' },
        { term: 'Internalisation', def: 'Any arrangement — tax, subsidy, bargain, merger — that makes the acting party bear the cost or capture the benefit it spills.' },
        { term: 'Private optimum', def: 'The quantity equating marginal private benefit with marginal private cost: 40 tonnes of steel, 30 hives here.' },
        { term: 'Social optimum', def: 'The quantity equating marginal social benefit with marginal social cost: 32.5 tonnes of steel, 40 hives here.' },
      ],
    },
    { kind: 'heading', text: 'Recap and the Road Ahead' },
    {
      kind: 'para',
      text: 'Hold four numbers from each economy. Steel: the market makes 40 tonnes where 32.5 is efficient, burning ½ × 15 × 7.5 = ₹56.25 per week, and a tax of ₹15 per tonne pulls it to efficiency. Bees: the market hosts 30 hives where 40 is efficient, leaving ½ × 20 × 10 = ₹100 per season on the table, and a ₹20 subsidy per hive recovers it. In both, the instrument size is not a judgement call; it is the external margin read off the gap between the curves.',
    },
    {
      kind: 'para',
      text: 'The chapter continues down the list of failures. A public good is this lesson\'s extreme case — a benefit so widely spilled that exclusion itself fails. The Coase bargaining route asks when private parties can price spillovers without the state. Asymmetric information, later in the chapter, moves the failure from unpriced effects to unseen quality. The welfare theorems supplied the benchmark; this chapter measures the distance, one priced wedge at a time.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Which of the following is the cleanest example of a production externality?',
          options: [
            'A rise in the coal price raises a steel plant\'s cost of making steel',
            'A plant\'s smoke lowers a neighbouring laundry\'s revenue',
            'A new tax on steel raises the market price of steel',
            'A strike halts the plant\'s output for a week',
          ],
          answer: 1,
          explain: 'The smoke is an unpriced cost of production falling on a party outside the transaction — the definition. A costlier input and a new tax act through market prices on the parties themselves; a strike is a supply shock, not a spillover.',
        },
        {
          q: 'A competitive industry has demand $P = 90 - Q$ and private marginal cost $P = 10 + Q$. Each unit imposes an external cost of ₹20. The efficient quantity is:',
          options: ['20 units', '30 units', '40 units', '60 units'],
          answer: 1,
          explain: 'Add the margin: $MSC = 10 + Q + 20 = 30 + Q$, and $30 + Q = 90 - Q$ gives $Q^* = 30$ at price 60. The 40 is the private optimum, which ignores the damage; 20 is the external cost itself; 60 is the efficient price, not a quantity.',
        },
        {
          q: 'An unregulated market produces $Q_P = 36$ units where $Q^* = 28$ is efficient, and the external cost is a constant ₹12 per unit. The deadweight loss is:',
          options: ['₹48', '₹96', '₹24', '₹432'],
          answer: 0,
          explain: 'The triangle is $\\frac{1}{2} \\times 12 \\times (36 - 28) = 48$ rupees. ₹96 forgets the half; ₹24 uses half the quantity gap; ₹432 = 12 × 36 is the total external damage at the private output, and only the part on the 8 excess units is a net loss.',
        },
        {
          q: 'In the steel case of this lesson (demand $P = 100 - Q$, private cost $P = 20 + Q$, external cost ₹15 per tonne), the corrective tax per tonne should be:',
          options: ['₹7.5, half the external cost', '₹15, the marginal external cost', '₹52.5, the producer net price', '₹67.5, the efficient price'],
          answer: 1,
          explain: 'The tax must equal the external cost per tonne, ₹15, so the plant\'s curve becomes $35 + Q$, the social one. ₹7.5 is the over-produced tonnage; ₹52.5 is what the plant keeps after the tax; ₹67.5 is the buyers\' price at the efficient point.',
        },
        {
          q: 'In the hive market of this lesson, which policy delivers the efficient 40 hives?',
          options: ['A tax of ₹20 per hive', 'A subsidy of ₹20 per hive', 'A price ceiling of ₹50 per hive', 'A quota of 30 hives'],
          answer: 1,
          explain: 'The subsidy raises the orchard\'s willingness to pay to $100 - Q$, the social demand curve, which meets supply at exactly 40 hives. The tax would push hives below 30; the ₹50 ceiling ratifies the private price; the quota freezes the market at 30.',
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
              q: 'A paper mill sells at demand $P = 120 - Q$ (₹ per tonne) with private marginal cost $P = 30 + Q$. Its effluent is assumed to impose an external cost of ₹18 per tonne downstream. Find the private and efficient output and price, the deadweight loss, and the corrective tax.',
              solution: [
                'Split the work: private crossing, social crossing, the triangle, then the tax.',
                'Take the private market: $30 + Q = 120 - Q$, so $2Q = 90$ and $Q_P = 45$ tonnes at $P = 120 - 45 = 75$ rupees.',
                'Now, add the external cost: $MSC = 30 + Q + 18 = 48 + Q$.',
                'So, $48 + Q = 120 - Q$ gives $Q^* = 36$ tonnes at $P^* = 84$ rupees.',
                'Check the excess: $45 - 36 = 9$ tonnes at a margin of ₹18.',
                'Hence $DWL = \\frac{1}{2} \\times 18 \\times 9 = 81$ rupees per period.',
                'Take the tax equal to the margin: $t = 18$ lifts the curve to $48 + Q$, which delivers exactly 36 tonnes.',
              ],
              answer: '$Q_P = 45$ at ₹75; $Q^* = 36$ at ₹84; DWL = ₹81; corrective tax ₹18 per tonne.',
              figures: [
                {
                  caption: 'The mill\'s private output 45 tonnes exceeds the efficient 36; the shaded triangle between them has area ½ × 18 × 9 = ₹81.',
                  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 470 340" width="100%" role="img" aria-label="Paper mill: demand crosses private marginal cost at 45 tonnes and social marginal cost at 36 tonnes; the shaded triangle between them is the deadweight loss of 81 rupees"><rect x="0" y="0" width="470" height="340" fill="#ffffff"/><line x1="60" y1="60" x2="420" y2="180" stroke="#334155" stroke-width="2.2"/><line x1="60" y1="240" x2="420" y2="120" stroke="#64748b" stroke-width="2.2"/><line x1="60" y1="204" x2="420" y2="84" stroke="#dc2626" stroke-width="2.2"/><polygon points="276,132 330,150 330,114" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.3"/><g stroke="#d97706" stroke-width="1.2" stroke-dasharray="5 4"><line x1="276" y1="132" x2="276" y2="300"/><line x1="330" y1="150" x2="330" y2="300"/></g><g stroke="#1e293b" stroke-width="1.5"><line x1="60" y1="300" x2="432" y2="300"/><line x1="60" y1="300" x2="60" y2="36"/></g><g stroke="#1e293b" stroke-width="1.2"><line x1="56" y1="60" x2="60" y2="60"/><line x1="56" y1="204" x2="60" y2="204"/><line x1="56" y1="240" x2="60" y2="240"/><line x1="276" y1="300" x2="276" y2="304"/><line x1="330" y1="300" x2="330" y2="304"/></g><circle cx="330" cy="150" r="3.5" fill="#1e293b" stroke="#ffffff" stroke-width="1"/><circle cx="276" cy="132" r="3.5" fill="#2563eb" stroke="#ffffff" stroke-width="1"/><g font-family="inherit" font-size="10.5" fill="#1e293b"><text x="52" y="64" text-anchor="end">120</text><text x="52" y="208" text-anchor="end">48</text><text x="52" y="244" text-anchor="end">30</text><text x="53" y="316" text-anchor="end">0</text><text x="276" y="316" text-anchor="middle">36</text><text x="330" y="316" text-anchor="middle">45</text></g><g font-family="inherit" font-size="10.5" font-weight="600"><text x="426" y="88" fill="#dc2626">MSC</text><text x="426" y="124" fill="#64748b">MPC</text><text x="426" y="184" fill="#334155">D</text></g><text x="245" y="330" text-anchor="middle" font-family="inherit" font-size="11" fill="#1e293b" font-weight="600">Q (tonnes)</text><text x="24" y="54" font-family="inherit" font-size="11" fill="#1e293b" font-weight="600">P (₹)</text></svg>',
                },
              ],
            },
            {
              q: 'Flu shots are supplied at $P = 30 + Q$ and demanded at $P = 90 - Q$ (₹ per dose). Each dose is assumed to confer an external benefit of ₹12 on people around the taker. Find the private and efficient quantity, the under-provision, the welfare loss, and the corrective subsidy.',
              solution: [
                'Take the private market: $90 - Q = 30 + Q$ gives $Q_P = 30$ doses at $P = 60$ rupees.',
                'Now, add the external benefit to demand: $MSB = 90 - Q + 12 = 102 - Q$.',
                'So, $102 - Q = 30 + Q$ gives $Q^* = 36$ doses at $P^* = 66$ rupees.',
                'Check the shortfall: $36 - 30 = 6$ doses at a margin of ₹12.',
                'Hence the loss is $\\frac{1}{2} \\times 12 \\times 6 = 36$ rupees.',
                'Take the subsidy equal to the margin: $s = 12$ lifts effective demand to $102 - Q$, delivering exactly 36 doses, buyers paying $90 - 36 = 54$ rupees net.',
              ],
              answer: '$Q_P = 30$ at ₹60; $Q^* = 36$ at ₹66; under-provision 6 doses; loss ₹36; subsidy ₹12 per dose.',
            },
            {
              q: 'For the steel market of this lesson — demand $P = 100 - Q$, private cost $P = 20 + Q$, external cost ₹15 per tonne — show by marginal reasoning that the tonnes between 32.5 and 40 destroy value, and confirm the total loss of ₹56.25 per week.',
              solution: [
                'Split value from cost at any $Q$: marginal value is $100 - Q$, full marginal cost $20 + Q + 15 = 35 + Q$.',
                'Take the 40th tonne: value $100 - 40 = 60$ rupees against social cost $35 + 40 = 75$ — it destroys $75 - 60 = 15$ rupees of surplus.',
                'Check the efficient margin: at $Q = 32.5$ value and social cost both equal ₹67.5, so the net loss is zero.',
                'So, the loss per tonne fades linearly from ₹15 to ₹0 as output falls from 40 to 32.5.',
                'Hence the total is $\\frac{1}{2} \\times 15 \\times 7.5 = 56.25$ rupees per week — the shaded triangle of the figure.',
              ],
              answer: 'Tonnes from 32.5 to 40 each cost society more than they are worth; the loss shrinks from ₹15 to ₹0 and totals ₹56.25 per week.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A refinery faces demand $P = 120 - 2Q$ with private marginal cost $P = 2Q$ (₹ per barrel, $Q$ in thousand barrels). Its discharge damage is an assumed $MEC = Q$ rupees per barrel — the external cost rises with output. Find the private and efficient outputs, the deadweight loss, and the corrective tax; verify the tax.',
              solution: [
                'Take the private market: $2Q = 120 - 2Q$ gives $4Q = 120$, so $Q_P = 30$ thousand barrels at $P = 60$ rupees.',
                'Now, build the social cost curve: $MSC = 2Q + Q = 3Q$.',
                'So, $3Q = 120 - 2Q$ gives $5Q = 120$, hence $Q^* = 24$ at $P^* = 120 - 48 = 72$ rupees.',
                'Check the loss at 30: social cost $3 \\times 30 = 90$ against value $120 - 60 = 60$, a gap of ₹30 falling to zero at 24.',
                'Hence $DWL = \\frac{1}{2} \\times 30 \\times (30 - 24) = 90$ rupees per period.',
                'Now, the tax: with a rising margin it equals the external cost at the efficient point, $t = MEC(Q^*) = 24$ rupees per barrel.',
                'Verify: the taxed curve is $2Q + 24 = 120 - 2Q$, so $4Q = 96$ and $Q = 24$ — exactly efficient.',
              ],
              answer: '$Q_P = 30$ at ₹60; $Q^* = 24$ at ₹72; DWL = ₹90; corrective tax ₹24 per barrel, the external cost at the efficient output.',
              figures: [
                {
                  caption: 'With a rising marginal external cost ($MEC = Q$), the private output 30 thousand barrels exceeds the efficient 24; the shaded triangle has area ½ × 30 × 6 = ₹90.',
                  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 470 340" width="100%" role="img" aria-label="Refinery with rising marginal external cost: private output 30 thousand barrels exceeds the efficient 24; the shaded triangle between them is the deadweight loss of 90 rupees"><rect x="0" y="0" width="470" height="340" fill="#ffffff"/><line x1="60" y1="60" x2="420" y2="220" stroke="#334155" stroke-width="2.2"/><line x1="60" y1="300" x2="420" y2="140" stroke="#64748b" stroke-width="2.2"/><line x1="60" y1="300" x2="420" y2="60" stroke="#dc2626" stroke-width="2.2"/><polygon points="276,156 330,180 330,120" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.3"/><g stroke="#d97706" stroke-width="1.2" stroke-dasharray="5 4"><line x1="276" y1="156" x2="276" y2="300"/><line x1="330" y1="180" x2="330" y2="300"/></g><g stroke="#1e293b" stroke-width="1.5"><line x1="60" y1="300" x2="432" y2="300"/><line x1="60" y1="300" x2="60" y2="56"/></g><g stroke="#1e293b" stroke-width="1.2"><line x1="56" y1="60" x2="60" y2="60"/><line x1="276" y1="300" x2="276" y2="304"/><line x1="330" y1="300" x2="330" y2="304"/></g><circle cx="330" cy="180" r="3.5" fill="#1e293b" stroke="#ffffff" stroke-width="1"/><circle cx="276" cy="156" r="3.5" fill="#2563eb" stroke="#ffffff" stroke-width="1"/><g font-family="inherit" font-size="10.5" fill="#1e293b"><text x="52" y="64" text-anchor="end">120</text><text x="53" y="316" text-anchor="end">0</text><text x="276" y="316" text-anchor="middle">24</text><text x="330" y="316" text-anchor="middle">30</text></g><g font-family="inherit" font-size="10.5" font-weight="600"><text x="426" y="64" fill="#dc2626">MSC</text><text x="426" y="144" fill="#64748b">MPC</text><text x="426" y="224" fill="#334155">D</text></g><text x="245" y="330" text-anchor="middle" font-family="inherit" font-size="11" fill="#1e293b" font-weight="600">Q (thousand barrels)</text><text x="24" y="54" font-family="inherit" font-size="11" fill="#1e293b" font-weight="600">P (₹)</text></svg>',
                },
              ],
            },
            {
              q: 'An orchard\'s demand for beehives is $P = 90 - Q$; beekeepers supply at $P = 30 + Q$ (₹ per hive per season). Each hive is assumed to raise fruit revenue by ₹16. Find the private and efficient number of hives, the welfare loss, the subsidy, and the outlay; verify the subsidy.',
              solution: [
                'Take the private market: $90 - Q = 30 + Q$ gives $Q_P = 30$ hives at $P = 60$ rupees.',
                'Now, lift demand by the external benefit: $MSB = 90 - Q + 16 = 106 - Q$.',
                'So, $106 - Q = 30 + Q$ gives $Q^* = 38$ hives at the beekeeper\'s marginal cost $30 + 38 = 68$ rupees.',
                'Check the shortfall: $38 - 30 = 8$ hives at a margin of ₹16.',
                'Hence the loss is $\\frac{1}{2} \\times 16 \\times 8 = 64$ rupees per season.',
                'Take the subsidy equal to the margin: $s = 16$ makes effective demand $106 - Q$, which meets supply at exactly 38 hives.',
                'So, the orchard pays $90 - 38 = 52$ rupees per hive, the beekeeper receives $52 + 16 = 68$, and the outlay is $16 \\times 38 = 608$ per season — a transfer recovering the ₹64 triangle.',
              ],
              answer: '$Q_P = 30$ at ₹60; $Q^* = 38$ at ₹68; loss ₹64; subsidy ₹16 per hive; outlay ₹608 per season.',
            },
            {
              q: 'A regulator taxes a polluting industry ₹15 per unit although the true external cost is ₹10 per unit. Demand is $P = 80 - Q$ and private marginal cost is $P = 20 + Q$ (₹ per unit). Find the efficient output, the output the over-sized tax delivers, and the deadweight loss it causes.',
              solution: [
                'Take the efficient point: $MSC = 20 + Q + 10 = 30 + Q$, and $30 + Q = 80 - Q$ gives $Q^* = 25$ units at $P^* = 55$ rupees.',
                'Now, the over-sized tax: the firm\'s curve becomes $20 + Q + 15 = 35 + Q$.',
                'So, $35 + Q = 80 - Q$ gives $Q_t = 22.5$ units at $P_t = 57.5$ rupees.',
                'Check the direction: the tax has pushed output $25 - 22.5 = 2.5$ units below the efficient level.',
                'For each unit between 22.5 and 25, marginal value exceeds social cost by $(80 - Q) - (30 + Q) = 50 - 2Q$ rupees — ₹5 at 22.5, zero at 25.',
                'Hence the over-tax destroys $\\frac{1}{2} \\times 5 \\times 2.5 = 6.25$ rupees of surplus — the same triangle, now from doing too little.',
              ],
              answer: 'Efficient output 25 units at ₹55; the ₹15 tax delivers only 22.5 units at ₹57.5 and destroys ₹6.25 of surplus.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson2: Lesson = {
  id: 'micro-public-goods-and-riders',
  number: '10.2',
  title: 'Public Goods and Riders',
  concepts: [
    'non-rivalry',
    'non-excludability',
    'private goods, club goods, common resources and public goods',
    'vertical summation of demands',
    'Samuelson condition',
    'free-rider problem',
    'incentive to understate willingness to pay',
    'compulsory finance and preference revelation',
  ],
  objectives: [
    'State non-rivalry and non-excludability precisely and classify a given good into the four-fold typology',
    'Derive the vertical-sum rule and compute the efficient quantity of a public good from individual demand curves',
    'Compute a household\'s private provision incentive and demonstrate the free-rider shortfall numerically',
    'Explain why compulsory finance is the standard remedy and why it inherits a preference-revelation problem',
  ],
  prerequisites: ['micro-the-welfare-theorems'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 10.1 met a failure in which prices ignored a third party. A deeper failure appears when the good itself refuses to be priced. A street lamp lights every passer-by at once: the same beam serves the shopkeeper, the cyclist and the dog asleep beneath it. No seller can hand that light to one resident and deny it to the rest, so no resident has much reason to buy it. This lesson works out what such goods do to efficiency, and why self-interest leaves them unprovided.',
    },
    {
      kind: 'para',
      text: 'The argument runs in four steps: pin down the two defining properties, non-rivalry and non-excludability, and build the four-way typology; derive the vertical-sum provision rule and work it numerically; run the free-rider arithmetic that makes voluntary provision fall short; then state the remedy, compulsory finance through taxation, and name the problem it inherits — people misstate their willingness to pay.',
    },
    { kind: 'heading', text: 'Two Properties That Break the Market' },
    {
      kind: 'para',
      text: 'Begin with rivalry. A good is said to be **rival** if one person\'s consumption of a unit reduces the amount available to anyone else — the kilo you eat is a kilo no one else can eat. A good is **non-rival** if one person\'s consumption leaves the amount available to others undiminished: the resident who walks beneath the lamp takes nothing from the cyclist behind her. Thus, for a non-rival good, $q_i = Q$ for each household $i$ — every household consumes the same total quantity.',
    },
    {
      kind: 'para',
      text: 'Excludability is the second property. A good is **excludable** if its owner can prevent someone from consuming it: the shopkeeper refuses to hand over the wheat until it is paid for. A good is **non-excludable** if no barrier, meter or law can practically keep a consumer away — a lamp that lights one house lights the whole street. And excludability moves with technology and law: an open broadcast excludes no one, while an encrypted feed excludes everyone without a subscription.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Pure public good',
      text: 'A good is a pure public good if it is non-rival — one person\'s consumption does not reduce anyone else\'s — and non-excludable — no consumer can be kept from it. Thus the whole quantity $Q$ is consumed by every household at once, so $q_i = Q$ for all $i$.',
    },
    {
      kind: 'para',
      text: 'Cross the two properties and every economic good lands in one of four boxes — the map drawn below and tabulated after it, each box fixed by a pair of yes-or-no answers. For example, place the four canonical goods.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Wheat is a **private good** — rival and excludable. Each kilo eaten by one household is unavailable to the rest, and the seller withholds it until paid.',
        'A streaming subscription is a **club good** — non-rival but excludable. One more viewer adds nothing to the platform\'s cost, while unpaid accounts are switched off.',
        'Groundwater is a **common resource** — rival but non-excludable. Every litre one farmer pumps leaves less for the neighbours, yet no fence can bar them from the water table.',
        'Street lighting and national defence are **public goods** — neither rival nor excludable. The same beam, the same shield, protects every resident at once, and none can be switched off.',
      ],
    },
    {
      kind: 'figure',
      caption: 'The goods typology map. The vertical axis asks whether one person\'s use reduces what is left for others; the horizontal axis asks whether a non-payer can be cut off. Wheat, the streaming plan, groundwater and street lighting fill the four corners; only the bottom-right corner defines the public goods of this lesson.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 460" style="width:100%;height:auto" role="img" aria-label="Two by two typology of goods by rivalry and excludability with wheat, groundwater, streaming and street lighting as examples"><rect x="0" y="0" width="620" height="460" fill="#ffffff"/><line x1="310" y1="62" x2="310" y2="398" stroke="#1e293b" stroke-width="1.8"/><polygon points="310,52 315,62 305,62" fill="#1e293b"/><polygon points="310,408 315,398 305,398" fill="#1e293b"/><line x1="74" y1="230" x2="546" y2="230" stroke="#1e293b" stroke-width="1.8"/><polygon points="556,230 546,225.5 546,234.5" fill="#1e293b"/><polygon points="64,230 74,225.5 74,234.5" fill="#1e293b"/><text x="310" y="42" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">RIVAL</text><text x="310" y="428" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">NON-RIVAL</text><text x="72" y="250" font-size="11.5" font-weight="bold" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">EXCLUDABLE</text><text x="548" y="250" text-anchor="end" font-size="11.5" font-weight="bold" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">NON-EXCLUDABLE</text><rect x="75" y="72" width="220" height="144" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><rect x="325" y="72" width="220" height="144" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><rect x="75" y="256" width="220" height="144" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><rect x="325" y="256" width="220" height="144" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2.6"/><text x="87" y="96" font-size="13" font-weight="bold" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">PRIVATE GOODS</text><text x="87" y="114" font-size="11" font-style="italic" fill="#64748b" font-family="Helvetica, Arial, sans-serif">rival · excludable</text><text x="87" y="132" font-size="11" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">Example: wheat</text><text x="87" y="150" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">A kilo eaten by one household is</text><text x="87" y="166" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">gone for the rest, and the seller</text><text x="87" y="182" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">withholds it until it is paid for.</text><text x="337" y="96" font-size="13" font-weight="bold" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">COMMON RESOURCES</text><text x="337" y="114" font-size="11" font-style="italic" fill="#64748b" font-family="Helvetica, Arial, sans-serif">rival · non-excludable</text><text x="337" y="132" font-size="11" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">Example: groundwater</text><text x="337" y="150" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">Each litre one farmer pumps</text><text x="337" y="166" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">leaves less for the others,</text><text x="337" y="182" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">yet no one can be barred.</text><text x="87" y="280" font-size="13" font-weight="bold" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">CLUB GOODS</text><text x="87" y="298" font-size="11" font-style="italic" fill="#64748b" font-family="Helvetica, Arial, sans-serif">non-rival · excludable</text><text x="87" y="316" font-size="11" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">Example: a streaming subscription</text><text x="87" y="334" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">One more viewer adds no cost, and</text><text x="87" y="350" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">any account that stops paying</text><text x="87" y="366" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">is switched off at once.</text><text x="337" y="280" font-size="13" font-weight="bold" fill="#7c3aed" font-family="Helvetica, Arial, sans-serif">PUBLIC GOODS</text><text x="337" y="298" font-size="11" font-style="italic" fill="#64748b" font-family="Helvetica, Arial, sans-serif">non-rival · non-excludable</text><text x="337" y="316" font-size="11" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">Examples: street lighting,</text><text x="337" y="332" font-size="11" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">national defence</text><text x="337" y="350" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">The same beam and the same shield</text><text x="337" y="366" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">protect every resident at once,</text><text x="337" y="382" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">and none can be excluded.</text></svg>',
    },
    {
      kind: 'table',
      caption: 'The typology in one line each',
      head: ['Type of good', 'Rival?', 'Excludable?', 'Example', 'The telling fact'],
      rows: [
        ['Private good', 'Yes', 'Yes', 'Wheat', 'Kilo eaten is gone; withheld until paid'],
        ['Club good', 'No', 'Yes', 'Streaming plan', 'Extra viewer free; non-payers blocked'],
        ['Common resource', 'Yes', 'No', 'Groundwater', 'Pumping depletes; cannot be barred'],
        ['Public good', 'No', 'No', 'Street lighting', 'One beam serves all; cannot switch off'],
      ],
    },
    {
      kind: 'para',
      text: 'The boxes are edges of a spectrum, not sealed chambers. An empty motorway is a club good at 3 a.m.; at 6 p.m. the same road is rival — one driver\'s road space is another driver\'s jam — and congestion pulls it toward the common-resource corner. Classification is a statement about the margin.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Classify at the margin',
      text: 'Rivalry and excludability are properties of a margin, not of a good forever. A road is non-rival when empty and rival when jammed; a broadcast is non-excludable until encryption arrives. Attach the quantity and the technology before you classify.',
    },
    { kind: 'heading', text: 'The Efficient Quantity: Sum the Demands Vertically' },
    {
      kind: 'para',
      text: 'How many lights should the village install? Recall how the market demand for a private good is assembled in the earlier chapters: consumers face one price, each buys a different quantity, and at each price the quantities add — the market curve is the horizontal sum. A public good reverses every step. All households face one quantity, so the price side must add: at each quantity, read every household\'s marginal willingness to pay and stack the rupee figures vertically.',
    },
    {
      kind: 'para',
      text: 'The welfare logic is the one the welfare theorems installed: provide a unit whenever the total gain exceeds its cost. Because a public good\'s unit is consumed by everyone at once, the gain from the marginal unit is the sum of everyone\'s marginal valuations of it. Keep installing while the stacked readings exceed ₹30; stop where the stack equals cost. That stopping rule is the Samuelson condition.',
    },
    {
      kind: 'derivation',
      title: 'The vertical-sum rule for a public good',
      statement: 'We derive the efficient-provision condition for a good every household consumes at once.',
      steps: [
        {
          label: 'Fix one quantity for all',
          formula: 'q_i = Q \\text{ for every household } i',
          explanation: 'A non-rival good delivers a single quantity that every household consumes whole.',
        },
        {
          label: 'Read each marginal benefit',
          formula: 'P_i = P_i(Q)',
          explanation: 'Each household has a marginal willingness to pay for the Q-th unit, read off its own demand curve.',
        },
        {
          label: 'Add the valuations of the same unit',
          formula: 'P_{soc}(Q) = \\sum_i P_i(Q)',
          explanation: 'All households enjoy the same unit, so its rupee valuations stack; social demand is the vertical sum.',
        },
        {
          label: 'Stop where the stack meets cost',
          formula: 'P_{soc}(Q) = MC(Q)',
          explanation: 'The Q-th light is worth installing while the summed reading covers its marginal cost.',
        },
      ],
      result: 'Efficient provision satisfies $\\sum_i P_i(Q) = MC(Q)$: add the demand curves vertically, then equate the sum to marginal cost.',
    },
    {
      kind: 'equation',
      latex: '\\sum_{i=1}^{n} P_i(Q) = MC(Q)',
      note: 'The Samuelson condition: the vertical sum of marginal willingnesses to pay equals marginal cost, with n households.',
    },
    {
      kind: 'formula',
      name: 'Samuelson condition',
      latex: '\\sum_i P_i(Q) = MC(Q)',
      note: 'Use for any non-rival good: add the demand prices at the same quantity, then equate the sum to marginal cost.',
    },
    {
      kind: 'para',
      text: 'Keep the two geometries apart. For a private good, a horizontal price line cuts the individual curves and the quantities add sideways. For a public good, one vertical line cuts all the curves at the same quantity and the rupee readings add upward — the vertical sum in the figure below. The worked example runs the rule on three households.',
    },
    {
      kind: 'example',
      title: 'Three households want street lights',
      steps: [
        'Setup: households 1, 2 and 3 value lights at $P_1 = 30 - 3Q$, $P_2 = 20 - 2Q$ and $P_3 = 10 - Q$ rupees per light, all consuming the same $Q$.',
        'Sum vertically: $P_{soc} = (30 - 3Q) + (20 - 2Q) + (10 - Q) = 60 - 6Q$ rupees for the Q-th light.',
        'Check the third light: at $Q = 3$ the readings are $21$, $14$ and $7$, worth $42 \\ge 30$ — install it.',
        'Equate to cost: $60 - 6Q = 30$ gives $Q = 5$.',
        'Check the fifth light: at $Q = 5$ the readings are $15$, $10$ and $5$, and $15 + 10 + 5 = 30$ — it exactly pays its way.',
        'Hence the efficient provision is $Q = 5$ lights, the point the figure marks.',
      ],
      answer: 'Five lights: the vertical sum 60 − 6Q meets the ₹30 cost at Q = 5.',
    },
    {
      kind: 'figure',
      caption: 'Vertical summation for street lights. The three thin lines are the household curves P₁ = 30 − 3Q, P₂ = 20 − 2Q and P₃ = 10 − Q; the thick line is their vertical sum ΣP = 60 − 6Q, which meets the ₹30 cost line at Q = 5, where the readings ₹15 + ₹10 + ₹5 stack exactly to ₹30. No individual curve ever rises above cost.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 616 408" style="width:100%;height:auto" role="img" aria-label="Three household demand curves for street lights are summed vertically; the vertical sum crosses the marginal cost line of thirty rupees at five lights"><rect x="0" y="0" width="616" height="408" fill="#ffffff"/><line x1="70" y1="340" x2="598" y2="340" stroke="#1e293b" stroke-width="1.8"/><polygon points="604,340 595,335.8 595,344.2" fill="#1e293b"/><line x1="70" y1="340" x2="70" y2="44" stroke="#1e293b" stroke-width="1.8"/><polygon points="70,38 75.2,47 64.8,47" fill="#1e293b"/><line x1="135" y1="340" x2="135" y2="346" stroke="#1e293b" stroke-width="1.4"/><line x1="200" y1="340" x2="200" y2="346" stroke="#1e293b" stroke-width="1.4"/><line x1="265" y1="340" x2="265" y2="346" stroke="#1e293b" stroke-width="1.4"/><line x1="330" y1="340" x2="330" y2="346" stroke="#1e293b" stroke-width="1.4"/><line x1="395" y1="340" x2="395" y2="346" stroke="#1e293b" stroke-width="1.4"/><line x1="460" y1="340" x2="460" y2="346" stroke="#1e293b" stroke-width="1.4"/><line x1="525" y1="340" x2="525" y2="346" stroke="#1e293b" stroke-width="1.4"/><line x1="590" y1="340" x2="590" y2="346" stroke="#1e293b" stroke-width="1.4"/><text x="135" y="359" text-anchor="middle" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">1</text><text x="200" y="359" text-anchor="middle" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">2</text><text x="265" y="359" text-anchor="middle" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">3</text><text x="330" y="359" text-anchor="middle" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">4</text><text x="395" y="359" text-anchor="middle" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">5</text><text x="460" y="359" text-anchor="middle" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">6</text><text x="525" y="359" text-anchor="middle" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">7</text><text x="590" y="359" text-anchor="middle" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">8</text><text x="60" y="354" text-anchor="end" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">0</text><line x1="64" y1="290" x2="70" y2="290" stroke="#1e293b" stroke-width="1.4"/><line x1="64" y1="240" x2="70" y2="240" stroke="#1e293b" stroke-width="1.4"/><line x1="64" y1="190" x2="70" y2="190" stroke="#1e293b" stroke-width="1.4"/><line x1="64" y1="140" x2="70" y2="140" stroke="#1e293b" stroke-width="1.4"/><line x1="64" y1="90" x2="70" y2="90" stroke="#1e293b" stroke-width="1.4"/><line x1="64" y1="40" x2="70" y2="40" stroke="#1e293b" stroke-width="1.4"/><text x="60" y="294" text-anchor="end" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">10</text><text x="60" y="244" text-anchor="end" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">20</text><text x="60" y="194" text-anchor="end" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">30</text><text x="60" y="144" text-anchor="end" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">40</text><text x="60" y="94" text-anchor="end" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">50</text><text x="60" y="44" text-anchor="end" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">60</text><line x1="70" y1="190" x2="590" y2="310" stroke="#334155" stroke-width="2"/><line x1="70" y1="240" x2="590" y2="320" stroke="#2563eb" stroke-width="2"/><line x1="70" y1="290" x2="590" y2="330" stroke="#64748b" stroke-width="2"/><line x1="70" y1="40" x2="590" y2="280" stroke="#7c3aed" stroke-width="3"/><line x1="70" y1="190" x2="590" y2="190" stroke="#dc2626" stroke-width="2"/><line x1="395" y1="190" x2="395" y2="340" stroke="#d97706" stroke-width="1.8" stroke-dasharray="7 5"/><circle cx="395" cy="190" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5"/><circle cx="395" cy="265" r="4" fill="#334155" stroke="#ffffff" stroke-width="1.2"/><circle cx="395" cy="290" r="4" fill="#2563eb" stroke="#ffffff" stroke-width="1.2"/><circle cx="395" cy="315" r="4" fill="#64748b" stroke="#ffffff" stroke-width="1.2"/><text x="78" y="181" font-size="11.5" fill="#334155" font-family="Helvetica, Arial, sans-serif">P₁ = 30 − 3Q</text><text x="78" y="230" font-size="11.5" fill="#2563eb" font-family="Helvetica, Arial, sans-serif">P₂ = 20 − 2Q</text><text x="210" y="280" font-size="11.5" fill="#64748b" font-family="Helvetica, Arial, sans-serif">P₃ = 10 − Q</text><text x="105" y="44" font-size="11.5" font-weight="bold" fill="#7c3aed" font-family="Helvetica, Arial, sans-serif">ΣP = 60 − 6Q (vertical sum)</text><text x="240" y="182" font-size="11.5" fill="#dc2626" font-family="Helvetica, Arial, sans-serif">MC = ₹30</text><text x="362" y="240" font-size="11" fill="#334155" font-family="Helvetica, Arial, sans-serif">₹15</text><line x1="380" y1="244" x2="392" y2="261" stroke="#334155" stroke-width="1.2"/><text x="345" y="278" font-size="11" fill="#2563eb" font-family="Helvetica, Arial, sans-serif">₹10</text><line x1="378" y1="281" x2="392" y2="287" stroke="#2563eb" stroke-width="1.2"/><text x="350" y="330" font-size="11" fill="#64748b" font-family="Helvetica, Arial, sans-serif">₹5</text><line x1="380" y1="327" x2="392" y2="318" stroke="#64748b" stroke-width="1.2"/><text x="410" y="160" font-size="11" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">at Q = 5 the readings stack:</text><text x="410" y="177" font-size="11.5" font-weight="bold" fill="#dc2626" font-family="Helvetica, Arial, sans-serif">₹15 + ₹10 + ₹5 = ₹30 = MC</text><text x="395" y="376" text-anchor="middle" font-size="12" font-weight="bold" fill="#d97706" font-family="Helvetica, Arial, sans-serif">efficient Q = 5</text><text x="330" y="397" text-anchor="middle" font-size="11.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">Street lights installed (Q)</text><text x="20" y="190" text-anchor="middle" font-size="11.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif" transform="rotate(-90 20 190)">Marginal willingness to pay (₹ per light)</text></svg>',
    },
    {
      kind: 'para',
      text: 'Walk the figure from left to right. Below five lights the stack tops ₹30, so the village gains by building; above five it falls short. At exactly five, ₹15, ₹10 and ₹5 pile up to ₹30 — the fifth light just pays for itself, which is what efficiency means at the margin.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why no private market forms',
      text: 'The highest reading any household ever offers is ₹30, and that for the very first light — exactly its cost. No individual curve rises above the cost line, so no household buying alone would order a light; yet the stacked curve towers above cost up to five lights. The efficient quantity exists only in the sum.',
    },
    { kind: 'heading', text: 'Free Riders: The Arithmetic of Understatement' },
    {
      kind: 'para',
      text: 'Efficiency demands five lights — who will buy them? Let the village try private provision: any household may order lights at ₹30 a light, and everyone — payer or not — enjoys whatever gets installed. The purchase carries a positive externality straight out of Lesson 10.1: the buyer\'s rupees light the neighbours\' streets for free. The derivation below computes each household\'s private optimum.',
    },
    {
      kind: 'para',
      text: 'Set the private decision up carefully. A household ordering privately pays the whole ₹30 and receives only its own marginal benefit in return; the benefit its light gives the other two households never enters the private ledger. So the household orders only while its own marginal benefit alone covers the full price — a much harder bar than the village\'s stacked bar, as the equations show.',
    },
    {
      kind: 'derivation',
      title: 'A lone payer buys nothing',
      statement: 'We compute how many lights a household orders when it alone pays the full ₹30 price.',
      steps: [
        {
          label: 'Compare own benefit with full price',
          formula: 'P_i(Q) = 30',
          explanation: 'A household ordering alone weighs only its own marginal willingness to pay against the price.',
        },
        {
          label: 'Household 1',
          formula: '30 - 3Q = 30 \\Rightarrow Q = 0',
          explanation: 'Household 1 values the very first light at exactly ₹30, no more, so it orders none.',
        },
        {
          label: 'Households 2 and 3',
          formula: '20 - 2Q = 30 \\Rightarrow Q = -5',
          explanation: 'Both others start below ₹30, so their equations have no positive solution: neither orders a light.',
        },
      ],
      result: 'At a private price of ₹30 a light, every household orders nothing: voluntary purchase provides $Q = 0$ lights, against the efficient five.',
    },
    {
      kind: 'para',
      text: 'Now soften the terms. The municipality proposes an equal cost-share — ₹10 per light from each household — and asks each household how many lights it wants. An honest household would compare its own marginal benefit with its ₹10 share, as the example works out; the honest answers alone already sink the scheme.',
    },
    {
      kind: 'example',
      title: 'What each household says at a ₹10 share',
      steps: [
        'Setup: at an equal share, each household compares its own marginal benefit with ₹10 per light.',
        'Household 1 would ask up to $30 - 3Q = 10$, hence $Q \\approx 6.7$ — six whole lights, the seventh being worth only $9 < 10$ to it.',
        'Household 2 would ask up to $20 - 2Q = 10$, hence $Q = 5$ lights.',
        'Household 3 would ask up to $10 - Q = 10$, hence $Q = 0$ lights: it refuses outright.',
        'Hence the honest demands — roughly six, five and none — do not even agree, and the smallest demander blocks the plan.',
      ],
      answer: 'Honest demands at a ₹10 share: about 6, 5 and 0 lights.',
    },
    {
      kind: 'para',
      text: 'The disagreement is only the surface; beneath it lies the incentive to understate, which comes straight from non-excludability. Whatever the others subscribe, the same lights shine on household 3\'s street; a rational household therefore reports a low figure — ideally zero — lets the others pay, and enjoys the illumination all the same. If every household reasons this way, subscriptions sink toward zero. The cruel twist: efficiency needs the true readings ₹15, ₹10 and ₹5 at the fifth light, and non-excludability rewards lying about exactly that.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Free riding is rational, not immoral',
      text: 'Do not read the result as a failure of character. Given non-excludability, understating costs a household nothing and saves it the whole subscription whenever the others give at all. The failure lies in the mechanism — the incentive to understate willingness to pay — not in the people caught in it.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Samuelson and Olson',
      text: 'Paul Samuelson\'s 1954 paper The Pure Theory of Public Expenditure derived the vertical-sum condition and argued that no price system could be relied on to provide such goods efficiently. Mancur Olson\'s 1965 The Logic of Collective Action gave the failure its name — the free rider — and showed that large groups underprovide collective goods even when every member would gain.',
    },
    { kind: 'heading', text: 'Compulsory Finance and the Revelation Problem' },
    {
      kind: 'para',
      text: 'The standard remedy is to make the finance compulsory. The municipality installs the five lights and pays the ₹150 bill from taxation. Compulsion closes the exit that non-excludability leaves open: a household cannot keep the light while withholding its share. And since no single household\'s willingness would buy a light, provision is just as well out of private hands.',
    },
    {
      kind: 'para',
      text: 'Compulsion purchases provision but inherits an information problem, because efficiency still needs the true numbers. The rule $\\sum_i P_i(Q) = MC(Q)$ runs on genuine marginal willingness to pay — precisely what understating has just been rewarded for. Five lights cost ₹150 and bring total benefits of ₹112.5, ₹75 and ₹37.5 — the areas under the three demand curves — a surplus of ₹75 over cost, so shares of ₹75, ₹50 and ₹25 would leave every household a gainer; yet designing those shares needs the true benefit figures, which no household volunteers for free. People misstate their willingness whenever a tax bill hangs on the answer: that is the preference-revelation problem, whose machinery belongs to public economics.',
    },
    {
      kind: 'para',
      text: 'Carry the lesson away in three sentences. A public good is defined by non-rivalry and non-excludability. Its efficient quantity comes from summing individual demands vertically and equating the sum to marginal cost. And voluntary provision collapses through the free-rider incentive, so compulsory finance provides the good and must confront the preference revelation it suppressed. The chapter\'s remaining failure is different in kind: information one side of a trade holds and the other does not.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-style pointers',
      text: 'University and UGC NET style papers test this material in three shapes: classify a listed good into the typology with a one-line reason; compute the vertical sum of two or three linear demands against a stated marginal cost; write a short note on why voluntary provision underprovides and how taxation answers it. Make the arithmetic automatic — the numbers are deliberately small.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Public good', def: 'A good that is non-rival — one person\'s consumption does not reduce another\'s — and non-excludable — no one can be kept from it, such as street lighting.' },
        { term: 'Non-rivalry', def: 'The property that one consumer\'s use of a unit leaves it fully available to others.' },
        { term: 'Non-excludability', def: 'The property that no barrier can practically prevent anyone from consuming the good, so no price can be enforced.' },
        { term: 'Private good', def: 'A rival and excludable good, such as wheat: each unit is used up by one consumer and withheld until paid for.' },
        { term: 'Club good', def: 'A non-rival but excludable good, such as a streaming subscription: extra users cost nothing but non-payers are blocked.' },
        { term: 'Common resource', def: 'A rival but non-excludable good, such as groundwater: use depletes it for everyone, yet no user can be barred.' },
        { term: 'Vertical summation', def: 'Adding individual demand prices at the same quantity to obtain the social demand for a public good.' },
        { term: 'Samuelson condition', def: 'The efficient-provision rule for a public good: the vertical sum of individual marginal willingnesses to pay equals marginal cost.' },
        { term: 'Free rider', def: 'A consumer who enjoys a non-excludable good without contributing to its cost.' },
        { term: 'Preference-revelation problem', def: 'The difficulty that people misstate their true willingness to pay whenever a tax or charge depends on their answer.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'A street lamp lights every passer-by at once, and no resident can be prevented from walking beneath it. The light is a',
          options: ['private good', 'club good', 'common resource', 'public good'],
          answer: 3,
          explain: 'Both properties hold: consumption is non-rival — one walker\'s light takes nothing from another\'s — and non-excludable — no one can be barred from the beam. A private good fails both tests, a club good is excludable, and a common resource is rival.',
        },
        {
          q: 'To find the efficient quantity of a public good, individual demand curves are summed vertically because',
          options: [
            'consumers buy different units at a common price',
            'every consumer enjoys the same unit, so rupee valuations add',
            'governments cannot observe individual quantities',
            'marginal cost curves are always vertical',
          ],
          answer: 1,
          explain: 'One quantity is consumed by all, so the rupee readings of that same unit stack. Horizontal summation is the private-good construction, where consumers buy different units at one price; observability is irrelevant to the geometry, and marginal cost is drawn as usual.',
        },
        {
          q: 'Three flatmates value a shared water cooler at $P_1 = 18 - 3Q$, $P_2 = 12 - 2Q$ and $P_3 = 6 - Q$ rupees per refill; a refill costs ₹12. The efficient number of refills is',
          options: ['2', '3', '4', '6'],
          answer: 2,
          explain: 'Sum vertically: $(18 - 3Q) + (12 - 2Q) + (6 - Q) = 36 - 6Q$, and $36 - 6Q = 12$ gives $Q = 4$: at the fourth refill the readings $6$, $4$ and $2$ add to exactly ₹12. Two and three leave gains unclaimed — the third refill is worth ₹18 — and six overprovides, the readings at six being zero.',
        },
        {
          q: 'A streaming platform serves extra viewers at no additional cost and deactivates unpaid accounts. The platform is a',
          options: ['public good', 'common resource', 'club good', 'private good'],
          answer: 2,
          explain: 'Non-rival but excludable is the club good: extra users cost nothing, yet non-payers are blocked. A public good would lack excludability, a common resource would be rival, and a private good is rival and excludable both.',
        },
        {
          q: 'Voluntary subscription to a non-excludable good underprovides it because',
          options: [
            'the good is rival, so units run out',
            'each household expects others to pay and enjoys the good anyway',
            'marginal cost always exceeds every individual demand price',
            'the vertical sum always lies below marginal cost',
          ],
          answer: 1,
          explain: 'Non-excludability makes withholding free whenever others contribute, so rational households understate and subscriptions fall short. The good is non-rival, not rival; an individual reading may equal marginal cost — the street lights\' highest was ₹30, exactly the price — and the vertical sum lies above cost up to the efficient point.',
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
              q: 'Classify each good into the typology with a one-line reason: (a) a lighthouse beam; (b) an uncongested toll motorway; (c) fish in the open ocean; (d) a kilo of rice.',
              solution: [
                'Split the test into two: does one user\'s use reduce what is left, and can a non-payer be cut off?',
                'Take (a): the beam guides every ship at once and no captain can be excluded — non-rival, non-excludable: a public good.',
                'Take (b): an extra car on the empty road delays no one, while the toll booth excludes — non-rival, excludable: a club good.',
                'Take (c): every fish landed leaves fewer for the fleet, and the open sea cannot be fenced — rival, non-excludable: a common resource.',
                'Take (d): the kilo eaten by one household is gone for others, and the seller withholds it until paid — rival, excludable: a private good.',
                'Hence the four goods fill the four boxes.',
              ],
              answer: 'Lighthouse: public good; toll motorway: club good; ocean fish: common resource; rice: private good.',
            },
            {
              q: 'Two neighbouring compounds want mosquito-spraying rounds. Household 1 values a round at $P_1 = 40 - 4R$ and household 2 at $P_2 = 20 - 2R$ rupees per round; a round costs ₹24. Find the efficient number of rounds and verify the marginal round.',
              solution: [
                'Setup: both compounds breathe the same sprayed air, so spraying is non-rival and demands sum vertically.',
                'Sum vertically: $P_{soc} = (40 - 4R) + (20 - 2R) = 60 - 6R$.',
                'Equate to cost: $60 - 6R = 24$ gives $R = 6$ rounds.',
                'Check the sixth round: $40 - 4(6) = 16$ and $20 - 2(6) = 8$, and $16 + 8 = 24$ — the last round exactly pays its way.',
                'Hence six rounds per season is efficient.',
              ],
              answer: 'Six rounds per season, where 60 − 6R meets the ₹24 cost.',
              figures: [
                {
                  caption: 'The vertical sum ΣMB = 60 − 6R of the compounds\' demands MB₁ = 40 − 4R and MB₂ = 20 − 2R meets the ₹24 cost line at R = 6, where the readings ₹16 + ₹8 exactly cover cost.',
                  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 310" style="width:100%;height:auto" role="img" aria-label="Two household demand curves for mosquito spraying summed vertically to meet a cost line of twenty-four rupees at six rounds"><rect x="0" y="0" width="420" height="310" fill="#ffffff"/><line x1="50" y1="250" x2="400" y2="250" stroke="#1e293b" stroke-width="1.8"/><polygon points="406,250 397,245.8 397,254.2" fill="#1e293b"/><line x1="50" y1="250" x2="50" y2="44" stroke="#1e293b" stroke-width="1.8"/><polygon points="50,38 54.6,47 45.4,47" fill="#1e293b"/><line x1="118" y1="250" x2="118" y2="256" stroke="#1e293b" stroke-width="1.4"/><line x1="186" y1="250" x2="186" y2="256" stroke="#1e293b" stroke-width="1.4"/><line x1="254" y1="250" x2="254" y2="256" stroke="#1e293b" stroke-width="1.4"/><line x1="322" y1="250" x2="322" y2="256" stroke="#1e293b" stroke-width="1.4"/><line x1="390" y1="250" x2="390" y2="256" stroke="#1e293b" stroke-width="1.4"/><text x="118" y="269" text-anchor="middle" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">2</text><text x="186" y="269" text-anchor="middle" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">4</text><text x="254" y="269" text-anchor="middle" font-size="12" font-weight="bold" fill="#d97706" font-family="Helvetica, Arial, sans-serif">6</text><text x="322" y="269" text-anchor="middle" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">8</text><text x="390" y="269" text-anchor="middle" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">10</text><line x1="44" y1="180" x2="50" y2="180" stroke="#1e293b" stroke-width="1.4"/><line x1="44" y1="110" x2="50" y2="110" stroke="#1e293b" stroke-width="1.4"/><line x1="44" y1="40" x2="50" y2="40" stroke="#1e293b" stroke-width="1.4"/><text x="40" y="184" text-anchor="end" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">20</text><text x="40" y="114" text-anchor="end" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">40</text><text x="40" y="44" text-anchor="end" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">60</text><line x1="50" y1="110" x2="390" y2="250" stroke="#334155" stroke-width="2"/><line x1="50" y1="180" x2="390" y2="250" stroke="#2563eb" stroke-width="2"/><line x1="50" y1="40" x2="390" y2="250" stroke="#7c3aed" stroke-width="2.5"/><line x1="50" y1="166" x2="390" y2="166" stroke="#dc2626" stroke-width="2"/><line x1="254" y1="166" x2="254" y2="250" stroke="#d97706" stroke-width="1.6" stroke-dasharray="6 4"/><circle cx="254" cy="166" r="4.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4"/><circle cx="254" cy="194" r="3.5" fill="#334155" stroke="#ffffff" stroke-width="1.2"/><circle cx="254" cy="222" r="3.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.2"/><text x="90" y="46" font-size="11.5" font-weight="bold" fill="#7c3aed" font-family="Helvetica, Arial, sans-serif">ΣMB</text><text x="58" y="102" font-size="11.5" fill="#334155" font-family="Helvetica, Arial, sans-serif">MB₁</text><text x="58" y="172" font-size="11.5" fill="#2563eb" font-family="Helvetica, Arial, sans-serif">MB₂</text><text x="320" y="158" font-size="11.5" fill="#dc2626" font-family="Helvetica, Arial, sans-serif">MC = ₹24</text><text x="250" y="140" font-size="10.5" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">at R = 6:</text><text x="250" y="154" font-size="10.5" font-weight="bold" fill="#dc2626" font-family="Helvetica, Arial, sans-serif">₹16 + ₹8 = ₹24 = MC</text><text x="227" y="291" text-anchor="middle" font-size="11" fill="#1e293b" font-family="Helvetica, Arial, sans-serif">Rounds of spraying (R)</text><text x="16" y="145" text-anchor="middle" font-size="11" fill="#1e293b" font-family="Helvetica, Arial, sans-serif" transform="rotate(-90 16 145)">Marginal WTP (₹ per round)</text></svg>',
                },
              ],
            },
            {
              q: 'In the street-light village ($P_1 = 30 - 3Q$, $P_2 = 20 - 2Q$, $P_3 = 10 - Q$, cost ₹30 a light), the municipality proposes five lights funded by a flat ₹10 per light from each household. Show the plan is efficient and that household 3 votes it down.',
              solution: [
                'Setup: five lights cost $5 \\times 30 = 150$ rupees; at ₹10 per light each household pays ₹50.',
                'Check efficiency: the fifth light\'s readings are $15 + 10 + 5 = 30$, exactly its cost.',
                'Take household 3\'s benefit: its readings fall from ₹10 to ₹5 in a straight line, so the area under its curve is $\\frac{10 + 5}{2} \\times 5 = 37.5$ rupees.',
                'Compare: ₹50 of cost against ₹37.5 of benefit leaves household 3 worse off by ₹12.5, so it votes the plan down.',
                'Hence a flat-share plan can be efficient and still fail.',
              ],
              answer: 'Household 3 loses ₹12.5 — benefit 37.5 against a ₹50 bill — and votes the plan down.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A residents\' welfare society wants night patrols. Its three blocks value a patrol at $P_1 = 20 - Q$, $P_2 = 14 - Q$ and $P_3 = 6 - Q$ rupees per patrol. A patrol costs ₹16. (a) Find the efficient number of patrols, noting where a block\'s valuation runs out. (b) Repeat for a patrol cost of ₹10.',
              solution: [
                'Setup: patrols are non-rival, so valuations stack vertically; a block whose valuation turns negative is read as zero.',
                'Sum by segment: up to $Q = 6$ the stack is $40 - 3Q$ (all three blocks in); past $Q = 6$ block 3 drops out, leaving $34 - 2Q$.',
                'Try the first segment at ₹16: $40 - 3Q = 16$ gives $Q = 8$, outside $Q \\le 6$ — discard it.',
                'Take the second: $34 - 2Q = 16$ gives $Q = 9$, which does lie between 6 and 14.',
                'Check the ninth patrol: readings $11$, $5$ and $0$ (block 3 truncated), and $11 + 5 + 0 = 16$.',
                'Hence (a) nine patrols.',
                'Now, at ₹10: $40 - 3Q = 10$ overshoots the first segment, while $34 - 2Q = 10$ gives $Q = 12$; check: $8 + 2 + 0 = 10$.',
                'Hence (b) twelve patrols.',
              ],
              answer: '(a) 9 patrols at ₹16; (b) 12 patrols at ₹10 — both on the segment after block 3 drops out.',
            },
            {
              q: 'For the street-light village, five lights cost ₹150 and deliver total benefits of ₹112.5, ₹75 and ₹37.5 to households 1, 2 and 3. (a) Verify that shares of ₹75, ₹50 and ₹25 fund the plan and leave every household a gainer. (b) Why can the municipality not simply announce these shares?',
              solution: [
                'Setup: the shares $75 + 50 + 25 = 150$ rupees, exactly the cost, so the plan is funded.',
                'Take household 1: ₹112.5 of benefit against ₹75 leaves a net gain of ₹37.5.',
                'Take households 2 and 3: ₹75 against ₹50 leaves ₹25, and ₹37.5 against ₹25 leaves ₹12.5 — all three gain, so the plan passes unanimously.',
                'For (b): designing the shares requires the true benefit figures, which are each household\'s private knowledge.',
                'Now, tie a share to the stated figure and the household understates: a smaller statement means a smaller bill with the same lighting.',
                'Hence the shares that would pass cannot be computed from what households say.',
              ],
              answer: '(a) Net gains of ₹37.5, ₹25 and ₹12.5 — every household gains. (b) The shares need the true valuations, which understatement never reveals.',
            },
            {
              q: 'True or false, with a one-line reason each. (a) A good that is non-rival must be non-excludable. (b) Summing the street-light demands horizontally at a price of ₹30 would yield the efficient five lights. (c) Compulsory taxation can finance the efficient quantity even though no single household would buy it alone.',
              solution: [
                'Take (a): false — a streaming platform is non-rival yet excludes non-payers; the two properties are independent.',
                'Take (b): false — at ₹30 household 1 demands $30 - 3Q = 30$, hence zero lights, and the others value even the first light below ₹30; the horizontal sum is zero, not five.',
                'Take (c): true — compulsion spreads the ₹150 bill across all three households, so provision rests on no single willingness.',
                'Hence the verdicts are false, false, true.',
              ],
              answer: '(a) False; (b) false — the horizontal sum at ₹30 is zero lights; (c) true.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson3: Lesson = {
  id: 'micro-the-lemons-named',
  number: '10.3',
  title: 'The Lemons Named',
  concepts: [
    'information asymmetry',
    'adverse selection',
    'moral hazard',
    'the lemons model',
    'pooling price',
    'unravelling',
    'signalling',
    'screening',
  ],
  objectives: [
    'Define information asymmetry and separate adverse selection from moral hazard by timing',
    'Compute the pooling price of a quality-blind buyer and trace the lemons unravelling to its end',
    'Restate the unravelling for an insurance pool and compute the premium after good risks exit',
    'Explain why a credible signal must be costlier for the bad type, and how a screening menu separates types',
    'Name the origin of the analysis and state the Nobel register in one qualitative sentence',
  ],
  prerequisites: ['micro-the-welfare-theorems'],
  blocks: [
    {
      kind: 'para',
      text: 'Lessons 10.1 and 10.2 catalogued two failures: externalities, where prices ignore social costs, and public goods, where no price can be charged at all. Both assumed traders know what they are trading. Drop that assumption and a third failure appears: when one side of a deal knows more than the other, the market for the better product can vanish entirely. The welfare theorems assumed complete information; asymmetric information is the third crack in that promise.',
    },
    {
      kind: 'para',
      text: 'The analysis has a famous origin. In 1970 George Akerlof published "The Market for Lemons: Quality Uncertainty and the Market Mechanism", giving economics its sharpest parable: the seller of a used car knows whether it is a peach or a lemon, and the buyer cannot tell. His answer — that good cars can be priced out of their own market — now organises how economists think about insurance, credit, and labour. This lesson names the two classic problems, works the lemons arithmetic, and catalogues the repairs.',
    },
    { kind: 'heading', text: 'Asymmetric Information and Its Two Classic Problems' },
    {
      kind: 'para',
      text: 'A trade is said to involve **information asymmetry** when one party knows a relevant characteristic of the transaction that the other cannot observe at any reasonable cost. Thus, the seller\'s information set strictly contains the buyer\'s: $I_{\\text{seller}} \\supset I_{\\text{buyer}}$. Only the owner knows whether the gearbox was rebuilt last summer; the buyer cannot buy that knowledge cheaply — the asymmetry is durable because it is uneconomical to close.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Information asymmetry',
      text: 'A market is said to exhibit **information asymmetry** when one side of a potential trade knows a material fact — quality, risk, or effort — that the other side cannot observe. Thus, $I_{\\text{informed}} \\supset I_{\\text{uninformed}}$. Its two classic consequences are adverse selection, before the trade, and moral hazard, after it.',
    },
    {
      kind: 'para',
      text: 'Economists separate those consequences by asking one question: when does the gap bite? If it bites **before** signing, the hidden thing is knowledge and the problem is **adverse selection** — the wrong counterparties show up. If it bites **after** signing, the hidden thing is action and the problem is **moral hazard** — behaviour changes once the deal is protected. The distinction is timing, not dishonesty; nobody needs to lie.',
    },
    { kind: 'para', text: 'For example, take three scenes from ordinary life.' },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'A used-car owner knows the car is a lemon; the buyer cannot tell. Lemons become over-represented among the cars actually offered — adverse selection.',
        'A person expecting hospitalisation values insurance most; the insurer sees only a form. The pool that buys is sicker than the population — adverse selection again.',
        'The same driver, once insured, brakes later and skips the service. The hidden behaviour follows the contract — moral hazard.',
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Timing is the whole test',
      text: 'Students often call the insured driver who speeds adverse selection. Ask when the hidden thing happens. Fast driving before the policy is hidden knowledge — selection. Driving that becomes faster because of the policy is hidden action — hazard. Same market, different repair.',
    },
    {
      kind: 'table',
      caption: 'Adverse selection versus moral hazard',
      head: ['Feature', 'Adverse selection', 'Moral hazard'],
      rows: [
        ['When it bites', 'before the trade', 'after the trade'],
        ['What is hidden', 'the type — quality or risk', 'the action — behaviour'],
        ['Classic arena', 'used cars, insurance applications, credit', 'insurance claims, employment'],
        ['Everyday picture', 'only lemons offered; only the ill buy cover', 'the insured driver brakes later'],
        ['Core countermeasure', 'signalling and screening', 'incentive design and monitoring'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'Information asymmetry', def: 'One party to a trade knows a material characteristic — quality, risk, or effort — that the other cannot observe.' },
        { term: 'Adverse selection', def: 'The pre-contract problem: at the offered price, those most eager to trade are the worst types for the other side.' },
        { term: 'Moral hazard', def: 'The post-contract problem: the protected party changes behaviour once the deal is signed, shifting risk to the other side.' },
        { term: 'Hidden knowledge', def: 'A fact about type or quality known to one side before the contract; the raw material of adverse selection.' },
        { term: 'Hidden action', def: 'A behaviour chosen after the contract, unseen by the other side; the raw material of moral hazard.' },
      ],
    },
    { kind: 'heading', text: 'The Lemons Model, Worked Step by Step' },
    {
      kind: 'para',
      text: 'Take a used-car market with exactly 100 cars: 50 peaches worth ₹4 lakh to any buyer and ₹3 lakh to their owners, and 50 lemons worth ₹1 lakh to buyers and ₹0.5 lakh to their owners. Every car is worth more to a buyer than to its owner, so each trade creates surplus — up to ₹1 lakh per peach, ₹0.5 lakh per lemon. Fix the four numbers in mind; the story is arithmetic on them.',
    },
    {
      kind: 'example',
      title: 'With quality visible, at what prices do the cars trade?',
      steps: [
        'Setup: a peach is worth ₹4 lakh to buyers and ₹3 lakh to its owner; a lemon ₹1 lakh and ₹0.5 lakh.',
        'A sale needs a price between the two valuations, so both sides gain.',
        'Peaches: any price from ₹3 to ₹4 lakh clears the market, say ₹3.5 lakh.',
        'Lemons: any price from ₹0.5 to ₹1 lakh, say ₹0.75 lakh.',
        'Hence all 100 cars can trade, with maximum surplus $50 \\times 1 + 50 \\times 0.5 = 75$ lakh rupees.',
      ],
      answer: 'Peaches trade between ₹3 and ₹4 lakh, lemons between ₹0.5 and ₹1 lakh; up to ₹75 lakh of surplus.',
    },
    {
      kind: 'para',
      text: 'Now hide the quality. Any car offered is a draw at random from the pool: the buyer will not pay the peach price — she might get a lemon — and need not pay the lemon price, because she might not. Her willingness to pay is the average value of the cars in the pool, which the derivation computes.',
    },
    {
      kind: 'derivation',
      title: 'The pooling price of a quality-blind buyer',
      statement: 'The price a buyer who cannot observe quality pays for a random car from an even pool of peaches and lemons.',
      steps: [
        { label: 'Average the buyer values', formula: 'V = \\frac{1}{2}(4) + \\frac{1}{2}(1)', explanation: 'a random car is a peach with probability one half, a lemon with one half.' },
        { label: 'Compute', formula: 'V = 2 + 0.5 = 2.5', explanation: 'half of ₹4 lakh plus half of ₹1 lakh is ₹2.5 lakh.' },
        { label: 'Compare with the peach owner', formula: '2.5 < 3', explanation: 'a peach owner will not accept less than ₹3 lakh; the offer falls ₹0.5 lakh short.' },
      ],
      result: 'The pooling price is $2.5$ lakh — below the $3$ lakh a peach owner demands — so no peach owner sells.',
    },
    {
      kind: 'equation',
      latex: '\\bar{P} = \\pi V_G + (1 - \\pi) V_B',
      note: 'The pooling price $\\bar{P}$: the average of buyer values over the cars offered, with $\\pi$ the peach share.',
    },
    {
      kind: 'formula',
      name: 'Pooling price',
      latex: '\\bar{P} = \\pi V_G + (1 - \\pi) V_B',
      note: 'What a buyer who cannot observe quality will pay: the probability-weighted average of buyer values in the pool.',
    },
    {
      kind: 'para',
      text: 'What happens next is the heart of the model. The example walks the unravelling one move at a time; the figure shows the same moves as three panels.',
    },
    {
      kind: 'example',
      title: 'Quality is hidden — trace the unravelling to its end',
      steps: [
        'Setup: 50 peaches (buyer value ₹4 lakh, seller value ₹3 lakh), 50 lemons (₹1 lakh, ₹0.5 lakh); buyers cannot tell them apart.',
        'Buyers offer at most the pooling price of ₹2.5 lakh for any car.',
        'Every peach owner refuses: the car is worth ₹3 lakh to him, so selling destroys ₹0.5 lakh.',
        'So peaches exit — kept another year, or sold to relatives — and only lemons remain offered.',
        'Buyers then value a random offered car at ₹1 lakh, and the price collapses to ₹1 lakh.',
        'Lemon owners, whose reservation is ₹0.5 lakh, sell gladly; the lemon market survives.',
        'Hence the peach market collapses entirely: 50 trades worth up to ₹1 lakh each never happen, though both sides would gain at any price between ₹3 and ₹4 lakh.',
      ],
      answer: 'Peaches exit at the ₹2.5 lakh pooling price; the price falls to ₹1 lakh; only lemons trade.',
    },
    {
      kind: 'figure',
      caption: 'The lemons unravelling in three panels. Panel 1 — quality visible: peaches trade between ₹3 and ₹4 lakh, lemons between ₹0.5 and ₹1 lakh. Panel 2 — quality hidden: buyers offer only the ₹2.5 lakh average, below the ₹3 lakh peach owners need, so good cars withdraw. Panel 3 — only lemons remain and the price sinks to ₹1 lakh. Each step is individually rational; nobody makes a mistake.',
      svg: '<svg viewBox="0 0 920 356" xmlns="http://www.w3.org/2000/svg" width="100%" role="img" aria-label="Three panels showing the used-car market unravelling: with quality visible both types trade; with quality hidden buyers offer the 2.5 lakh average and good cars exit; only lemons trade at 1 lakh"><rect x="66" y="44" width="240" height="248" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="316" y="44" width="240" height="248" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="566" y="44" width="240" height="248" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><g stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"><line x1="62" y1="90" x2="810" y2="90"/><line x1="62" y1="140" x2="810" y2="140"/><line x1="62" y1="190" x2="810" y2="190"/><line x1="62" y1="240" x2="810" y2="240"/><line x1="62" y1="265" x2="810" y2="265"/></g><line x1="58" y1="52" x2="58" y2="292" stroke="#1e293b" stroke-width="1.8"/><line x1="58" y1="292" x2="816" y2="292" stroke="#1e293b" stroke-width="1.8"/><g stroke="#1e293b" stroke-width="1.4"><line x1="53" y1="90" x2="58" y2="90"/><line x1="53" y1="140" x2="58" y2="140"/><line x1="53" y1="190" x2="58" y2="190"/><line x1="53" y1="240" x2="58" y2="240"/><line x1="53" y1="265" x2="58" y2="265"/></g><g font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="end"><text x="50" y="94">4</text><text x="50" y="144">3</text><text x="50" y="194">2</text><text x="50" y="244">1</text><text x="50" y="269">0.5</text></g><text x="16" y="230" transform="rotate(-90 16 230)" font-family="sans-serif" font-size="11.5" fill="#1e293b" text-anchor="middle">price (₹ lakh)</text><text x="186" y="34" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="middle">1 · Quality visible</text><text x="436" y="34" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="middle">2 · Quality hidden</text><text x="686" y="34" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="middle">3 · Only lemons remain</text><rect x="106" y="90" width="36" height="50" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/><text x="148" y="94" font-family="sans-serif" font-size="10.5" fill="#1e293b">buyer ₹4</text><text x="148" y="144" font-family="sans-serif" font-size="10.5" fill="#1e293b">seller ₹3</text><rect x="196" y="240" width="36" height="25" fill="#ffffff" stroke="#7c3aed" stroke-width="1.8"/><text x="238" y="244" font-family="sans-serif" font-size="10.5" fill="#1e293b">buyer ₹1</text><text x="238" y="269" font-family="sans-serif" font-size="10.5" fill="#1e293b">seller ₹0.5</text><text x="124" y="307" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">Good car</text><text x="214" y="307" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">Lemon</text><text x="186" y="185" font-family="sans-serif" font-size="10.5" font-style="italic" fill="#64748b" text-anchor="middle">both types trade</text><rect x="356" y="90" width="36" height="50" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/><text x="350" y="82" font-family="sans-serif" font-size="10.5" fill="#1e293b">sellers need ₹3</text><line x1="320" y1="165" x2="552" y2="165" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6 4"/><text x="324" y="157" font-family="sans-serif" font-size="10.5" fill="#dc2626">buyers offer ₹2.5 (average value)</text><rect x="446" y="240" width="36" height="25" fill="#ffffff" stroke="#7c3aed" stroke-width="1.8"/><line x1="398" y1="112" x2="508" y2="112" stroke="#d97706" stroke-width="2"/><polygon points="516,112 506,107 506,117" fill="#d97706"/><text x="458" y="103" font-family="sans-serif" font-size="10.5" fill="#7c3aed" text-anchor="middle">good cars exit</text><text x="374" y="307" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">Good car</text><text x="464" y="307" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">Lemon</text><rect x="606" y="90" width="36" height="50" fill="none" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4"/><line x1="604" y1="88" x2="644" y2="142" stroke="#dc2626" stroke-width="2.4"/><line x1="604" y1="142" x2="644" y2="88" stroke="#dc2626" stroke-width="2.4"/><text x="604" y="156" font-family="sans-serif" font-size="10.5" fill="#dc2626">good cars gone</text><rect x="700" y="240" width="36" height="25" fill="#ffffff" stroke="#7c3aed" stroke-width="1.8"/><line x1="570" y1="240" x2="802" y2="240" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6 4"/><text x="574" y="231" font-family="sans-serif" font-size="10.5" fill="#dc2626">price falls to ₹1</text><text x="624" y="307" font-family="sans-serif" font-size="11" fill="#64748b" text-anchor="middle">Good car</text><text x="718" y="307" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">Lemon</text><text x="460" y="336" font-family="sans-serif" font-size="11" fill="#059669" text-anchor="middle">bar top edge = buyer value · bar bottom edge = seller value · prices in ₹ lakh</text></svg>',
    },
    {
      kind: 'para',
      text: 'No step needs a villain. Buyers are rational to pay ₹2.5 lakh for a coin toss between ₹4 lakh and ₹1 lakh, peach owners to refuse, and buyers to mark the price down once the good cars are gone. Bad-driving-out-good echoes Gresham\'s law, but the mechanism is not a legally fixed price — it is a pooling price created by ignorance.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Count the missing surplus',
      text: 'When the peach market dies, up to $50 \\times 1 = 50$ lakh rupees of gains from trade evaporate: fifty cars worth ₹4 lakh to buyers sit with owners who value them at ₹3 lakh. That ₹50 lakh is the deadweight loss of ignorance.',
    },
    {
      kind: 'derivation',
      title: 'When does the peach market survive',
      statement: 'The smallest peach share for which the pooling price still clears the peach owner\'s reservation.',
      steps: [
        { label: 'Pooling price at peach share π', formula: '\\bar{P} = 4\\pi + 1(1-\\pi) = 1 + 3\\pi', explanation: 'a random car is a peach with probability π.' },
        { label: 'Peach owners stay only if', formula: '1 + 3\\pi \\ge 3', explanation: 'the pooling offer must reach the ₹3 lakh reservation.' },
        { label: 'Solve', formula: '\\pi \\ge \\frac{2}{3}', explanation: 'the pool must be at least two-thirds peaches.' },
      ],
      result: 'The peach market survives hidden quality only if $\\pi \\ge \\frac{2}{3}$; the even pool, with $\\pi = \\frac{1}{2}$, collapses.',
    },
    {
      kind: 'formula',
      name: 'Lemons survival condition',
      latex: '\\pi \\ge \\frac{S_G - V_B}{V_G - V_B}',
      note: 'The good-car market survives hidden quality only if the good-car share reaches this ratio; with the lesson numbers, (3 - 1)/(4 - 1) = 2/3.',
    },
    {
      kind: 'para',
      text: 'Two remarks close the car lot. First, the failure is selective: lemons still trade, because a cheap lemon is an honest lemon; what dies is the market for the better product — the wrong cars show up, hence adverse selection. Second, a half-peach pool is a mild case and the market still unravelled: no cynicism, only arithmetic.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Lemons problem', def: 'The collapse of trade in higher-quality goods when buyers cannot observe quality and pay only the pool average.' },
        { term: 'Pooling price', def: 'The single price offered when types cannot be distinguished: the average value of the goods actually offered.' },
        { term: 'Unravelling', def: 'The stepwise exit of better types as the pooling price falls below their reservations, until only the worst type trades.' },
        { term: 'Reservation value', def: 'The lowest price a seller accepts; here ₹3 lakh for a peach owner and ₹0.5 lakh for a lemon owner.' },
      ],
    },
    { kind: 'heading', text: 'The Same Unravelling in Insurance' },
    {
      kind: 'para',
      text: 'Move the story to the insurance office and only the nouns change. The applicant knows her health and intentions; the insurer sees a form. A policy priced at the average risk of the population is a bargain for the worst risks and a rip-off for the best, so the best quietly decline or self-insure, leaving a pool sicker than the one priced for. Premiums rise, more good risks leave, and the pool worsens again: the death spiral, the lemons unravelling with a policy in place of a car.',
    },
    {
      kind: 'example',
      title: 'A health pool of 100 applicants, priced blind',
      steps: [
        'Setup: 50 healthy applicants with expected annual claims of ₹2,000, and 50 with chronic conditions expecting ₹8,000; the insurer cannot tell them apart.',
        'The premium must cover the average expected claim; take administrative costs as zero.',
        'Average: $\\frac{1}{2}(2000) + \\frac{1}{2}(8000) = 1000 + 4000 = 5000$, so the pooling premium is ₹5,000.',
        'A healthy applicant expecting ₹2,000 of claims will not pay ₹5,000; she drops out.',
        'Now the remaining pool has an average claim of ₹8,000, so the premium must rise to ₹8,000.',
        'Hence the average premium drives out the good risks; only high risks remain insured.',
      ],
      answer: 'Pooling premium ₹5,000; the healthy exit; the premium becomes ₹8,000.',
    },
    {
      kind: 'para',
      text: 'The repair hides in plain sight at most workplaces. Group insurance joins a whole staff as one pool, so the healthy cannot opt out one by one — participation is a condition of the scheme, not a choice. That is also the logic of compulsory third-party motor insurance: if exit is impossible, the pooling premium never unravels.',
    },
    { kind: 'heading', text: 'Countermeasures: Signalling, Screening, and the State' },
    {
      kind: 'para',
      text: 'Asymmetric information destroys value, and destroyed value is an incentive: whoever credibly closes the gap can claim part of the recovered surplus. Who moves first names the move. If the informed side acts, it is **signalling**; if the uninformed side acts, it is **screening**.',
    },
    {
      kind: 'para',
      text: 'A signal must be costly to be credible and — the crucial economics — differentially costly: cheap for the good type, ruinous for the bad. A warranty on a peach costs the owner almost nothing, since few repairs are coming; the same warranty on a lemon is a promise to rebuild the gearbox. Offered one, the peach owner shrugs, the lemon owner flinches, and buyers read the shrug. Brand names, certification, and Michael Spence\'s job-market education share the structure: investments that pay off only if the sender is honest.',
    },
    {
      kind: 'para',
      text: 'Screening flips the direction: the uninformed side designs a menu and lets the types sort themselves. An insurer posts two policies — cheap with a ₹10,000 deductible, dear with full cover — and asks no questions. Careful drivers keep the deductible and pay little; careless drivers cannot afford it and buy full cover. Each type picks its own option — self-selection. The figure below maps the territory: each problem, before and after the trade, with its countermeasure and an example.',
    },
    {
      kind: 'figure',
      caption: 'The information-asymmetry map. Before the trade the hidden thing is knowledge — adverse selection — met by signals from the informed side (the dealer\'s warranty) and screens designed by the uninformed side (the deductible choice separating careful from careless drivers). After the trade the hidden thing is action — the insured driver who speeds — met by incentive design and monitoring. State instruments run beneath both problems.',
      svg: '<svg viewBox="0 0 860 412" xmlns="http://www.w3.org/2000/svg" width="100%" role="img" aria-label="Map of asymmetric information problems and countermeasures: before the trade adverse selection is met by signalling and screening; after the trade moral hazard is met by incentive design and monitoring; state instruments apply to both"><text x="215" y="30" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="middle">BEFORE THE TRADE</text><text x="645" y="30" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="middle">AFTER THE TRADE</text><line x1="40" y1="59" x2="812" y2="59" stroke="#d97706" stroke-width="1.6"/><polygon points="820,59 810,54 810,64" fill="#d97706"/><rect x="386" y="44" width="88" height="30" rx="15" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><text x="430" y="63" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#2563eb" text-anchor="middle">THE TRADE</text><line x1="430" y1="88" x2="430" y2="316" stroke="#d97706" stroke-width="1.2" stroke-dasharray="5 4"/><rect x="20" y="96" width="400" height="68" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/><text x="220" y="116" font-family="sans-serif" font-size="12" font-weight="bold" fill="#dc2626" text-anchor="middle">ADVERSE SELECTION — hidden knowledge</text><text x="220" y="133" font-family="sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">The wrong counterparties show up before the deal:</text><text x="220" y="147" font-family="sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">only lemons offered; only the high-risk apply</text><rect x="440" y="96" width="400" height="68" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/><text x="640" y="116" font-family="sans-serif" font-size="12" font-weight="bold" fill="#dc2626" text-anchor="middle">MORAL HAZARD — hidden action</text><text x="640" y="133" font-family="sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">Behaviour changes once the deal is protected:</text><text x="640" y="147" font-family="sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">the fully insured driver drives faster</text><g stroke="#d97706" stroke-width="1.6"><line x1="116" y1="164" x2="116" y2="179"/><line x1="324" y1="164" x2="324" y2="179"/><line x1="536" y1="164" x2="536" y2="179"/><line x1="744" y1="164" x2="744" y2="179"/></g><g fill="#d97706"><polygon points="116,186 111,177 121,177"/><polygon points="324,186 319,177 329,177"/><polygon points="536,186 531,177 541,177"/><polygon points="744,186 739,177 749,177"/></g><rect x="20" y="188" width="192" height="134" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><text x="116" y="208" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563eb" text-anchor="middle">SIGNALLING</text><text x="116" y="224" font-family="sans-serif" font-size="10.5" font-style="italic" fill="#64748b" text-anchor="middle">the informed side acts</text><g font-family="sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="116" y="242">invests in a signal that is</text><text x="116" y="255">costly for the bad type</text><text x="116" y="268">Example: a 12-month warranty,</text><text x="116" y="281">a brand, certification</text></g><rect x="228" y="188" width="192" height="134" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><text x="324" y="208" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563eb" text-anchor="middle">SCREENING</text><text x="324" y="224" font-family="sans-serif" font-size="10.5" font-style="italic" fill="#64748b" text-anchor="middle">the uninformed side acts</text><g font-family="sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="324" y="242">designs a menu so each</text><text x="324" y="255">type picks its own option</text><text x="324" y="268">Example: a cheap, high-</text><text x="324" y="281">deductible policy chosen</text><text x="324" y="294">by careful drivers</text></g><rect x="440" y="188" width="192" height="134" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><text x="536" y="208" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563eb" text-anchor="middle">INCENTIVE DESIGN</text><text x="536" y="224" font-family="sans-serif" font-size="10.5" font-style="italic" fill="#64748b" text-anchor="middle">the uninformed side acts</text><g font-family="sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="536" y="242">makes the insured bear</text><text x="536" y="255">part of the loss once</text><text x="536" y="268">the deal is signed</text><text x="536" y="281">Example: co-payment,</text><text x="536" y="294">no-claim bonus</text></g><rect x="648" y="188" width="192" height="134" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><text x="744" y="208" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563eb" text-anchor="middle">MONITORING</text><text x="744" y="224" font-family="sans-serif" font-size="10.5" font-style="italic" fill="#64748b" text-anchor="middle">the uninformed side acts</text><g font-family="sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="744" y="242">watches behaviour and</text><text x="744" y="255">enforces the contract</text><text x="744" y="268">Example: the insurer</text><text x="744" y="281">investigates doubtful</text><text x="744" y="294">claims</text></g><g stroke="#334155" stroke-width="1.2" stroke-dasharray="4 3"><line x1="116" y1="324" x2="116" y2="338"/><line x1="324" y1="324" x2="324" y2="338"/><line x1="536" y1="324" x2="536" y2="338"/><line x1="744" y1="324" x2="744" y2="338"/></g><g fill="#334155"><polygon points="116,344 111,336 121,336"/><polygon points="324,344 319,336 329,336"/><polygon points="536,344 531,336 541,336"/><polygon points="744,344 739,336 749,336"/></g><rect x="20" y="346" width="820" height="52" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/><text x="430" y="368" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155" text-anchor="middle">THE STATE — instruments for both problems</text><text x="430" y="386" font-family="sans-serif" font-size="10.5" fill="#334155" text-anchor="middle">mandatory disclosure of defects · compulsory insurance · minimum-quality standards</text></svg>',
    },
    {
      kind: 'para',
      text: 'Some gaps are too wide for private cleverness, and the state\'s instruments are blunt on purpose. **Mandatory disclosure** forces hidden knowledge into the open: sellers declare known defects, and concealment voids the deal. **Compulsory insurance** attacks unravelling at the root — if everyone must join, good risks cannot exit and the pooling premium holds, the logic of compulsory third-party motor insurance under India\'s Motor Vehicles Act, 1988. Minimum-quality standards do the same for products. Each instrument trades a little freedom of contract for a market that would otherwise not exist.',
    },
    {
      kind: 'table',
      caption: 'Who repairs what, and how',
      head: ['Instrument', 'Who acts', 'Mechanism', 'Everyday example'],
      rows: [
        ['Signalling', 'the informed side', 'pays for a signal costlier for the bad type', 'a 12-month warranty on a used car'],
        ['Screening', 'the uninformed side', 'designs a menu so each type self-selects', 'the high-deductible choice of careful drivers'],
        ['Incentive design', 'the uninformed side, after the deal', 'makes the insured bear part of the loss', 'no-claim bonus; co-payment'],
        ['Mandatory disclosure', 'the state', 'forces hidden knowledge into the open', 'declaring known defects before a sale'],
        ['Compulsory insurance', 'the state', 'keeps the good risks inside the pool', 'compulsory third-party motor cover'],
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three moves of every exam-style numerical',
      text: 'Compute the pooling price as the probability-weighted average of buyer values. Check it against the better seller\'s reservation value. Conclude which types trade, and if the good type exits, recompute the price of what remains.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Signalling', def: 'A costly action by the informed side that reveals its type, working only if it is cheaper for the good type.' },
        { term: 'Screening', def: 'A menu designed by the uninformed side so that each type voluntarily picks a different option.' },
        { term: 'Self-selection', def: 'The separation of types when each picks the option designed for it from a screening menu.' },
        { term: 'Deductible', def: 'The loss the policyholder pays before the insurer pays; a cheap high-deductible policy attracts careful drivers.' },
        { term: 'Mandatory disclosure', def: 'A legal requirement that the informed side reveal known defects before the contract is signed.' },
        { term: 'Compulsory insurance', def: 'A legal requirement that all join the risk pool, preventing good risks from exiting.' },
      ],
    },
    { kind: 'heading', text: 'Where the Analysis Came From' },
    {
      kind: 'para',
      text: 'The paper looks unremarkable: George Akerlof, "The Market for Lemons: Quality Uncertainty and the Market Mechanism", Quarterly Journal of Economics, 1970. Its example was the American used-car market, where a lemon is slang for a defective car. It argued that informational gaps can make markets for good-quality goods vanish entirely, and it now stands among the most cited papers in modern economics.',
    },
    {
      kind: 'para',
      text: 'The register of the idea fits in one sentence: the asymmetric-information programme transformed the theory of insurance and of finance — where lenders face borrowers who know more about their own projects — and changed how economists read every market in which one side knows more. The 2001 Nobel Memorial Prize in Economic Sciences recognised Akerlof, Michael Spence, and Joseph Stiglitz for their analyses of markets with asymmetric information: Akerlof the lemons, Spence signalling, Stiglitz screening.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Akerlof, 1970',
      text: 'George Akerlof\'s "The Market for Lemons: Quality Uncertainty and the Market Mechanism" appeared in the Quarterly Journal of Economics in 1970. The line of work it opened — the analysis of markets with asymmetric information — was recognised by the 2001 Nobel Memorial Prize in Economic Sciences, shared by Akerlof, Michael Spence, and Joseph Stiglitz.',
    },
    {
      kind: 'para',
      text: 'Chapter 10 now holds the three families of market failure. Externalities break the price when costs spill onto bystanders; public goods when benefits cannot be charged for; asymmetric information when one side cannot see what it is buying. Each has its repair — taxes and permits, public provision, signalling and screening and disclosure — and each repair has its own costs: that map is the modern case for and against leaving markets alone.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Buyers cannot tell 50 peaches (buyer value ₹4 lakh) from 50 lemons (₹1 lakh). The most a buyer pays for a random car is:',
          options: ['₹1 lakh', '₹2 lakh', '₹2.5 lakh', '₹4 lakh'],
          answer: 2,
          explain: 'The pooling price is the average buyer value: $\\frac{1}{2}(4) + \\frac{1}{2}(1) = 2.5$ lakh. ₹1 lakh is what a known lemon fetches; ₹4 lakh assumes a known peach; ₹2 lakh is no average at all.',
        },
        {
          q: 'Why do peach owners refuse to sell at the pooling price?',
          options: ['The ₹2.5 lakh offer is below their ₹3 lakh reservation value', 'Peaches cost more to maintain', 'Buyers prefer lemons', 'The state forbids used-car sales'],
          answer: 0,
          explain: 'Selling at ₹2.5 lakh destroys ₹0.5 lakh for an owner who values the car at ₹3 lakh. Maintenance, tastes, and legal bans play no role; the exit is arithmetic.',
        },
        {
          q: 'Which of the following is adverse selection rather than moral hazard?',
          options: ['The insured driver starts braking later', 'Only the least healthy applicants buy the health policy', 'The insurer investigates a doubtful claim', 'The premium rises after a bad year'],
          answer: 1,
          explain: 'The sick self-select into the pool before the contract — hidden knowledge. Braking later is post-contract behaviour — moral hazard; investigation is a countermeasure, and a rising premium a consequence.',
        },
        {
          q: 'A used-car warranty works as a signal because:',
          options: ['it is free for every seller', 'the government mandates it', 'it is cheap for a peach owner to honour and costly for a lemon owner', 'it raises the lemon owner\'s asking price'],
          answer: 2,
          explain: 'A credible signal is differentially costly — cheap for the peach owner to honour, ruinous for the lemon owner. A free signal would be sent by everyone; a mandated one is a rule, not a signal; and the lemon\'s asking price is beside the point.',
        },
        {
          q: 'Screening differs from signalling because in screening:',
          options: ['the informed side sends a costly signal', 'the less-informed side designs a menu of choices', 'the state compels disclosure', 'everyone pays the pooling price'],
          answer: 1,
          explain: 'Screens are menus designed by the uninformed side so each type reveals itself by its choice. Signals are sent by the informed side; compulsion is neither; and the pooling price is the disease, not the cure.',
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
              q: 'A pool has 40 peaches (buyer value ₹6 lakh, seller value ₹4.5 lakh) and 60 lemons (₹2 lakh, ₹1 lakh); quality is hidden. Find the pooling price and which cars end up trading.',
              solution: [
                'Split the pool: the peach share is $\\pi = 0.4$, the lemon share 0.6.',
                'Take the pooling price: $\\bar{P} = 0.4 \\times 6 + 0.6 \\times 2 = 2.4 + 1.2 = 3.6$ lakh.',
                'Check the peach owner: ₹3.6 lakh is below the ₹4.5 lakh reservation, so peaches withdraw.',
                'Now, only lemons remain, so buyers pay ₹2 lakh, which clears the ₹1 lakh reservation.',
                'Hence only lemons trade, between ₹1 lakh and ₹2 lakh.',
              ],
              answer: 'Pooling price ₹3.6 lakh; peaches exit; only lemons trade at ₹2 lakh.',
            },
            {
              q: 'An insurer cannot distinguish 60 low-risk applicants (expected annual claims ₹1,500 each) from 40 high-risk ones (₹4,500 each). Find the pooling premium and the premium that survives.',
              solution: [
                'Split the pool: the low-risk share is 0.6 and the high-risk share is 0.4.',
                'Take the pooling premium: $0.6 \\times 1500 + 0.4 \\times 4500 = 900 + 1800 = 2700$ rupees.',
                'Check the low risks: paying ₹2,700 for expected claims of ₹1,500 is a bad deal, so they drop out.',
                'Now, only high risks remain, so the premium must rise to ₹4,500.',
                'Hence the unravelling repeats: good risks exit, only high risks stay insured.',
              ],
              answer: 'Pooling premium ₹2,700; after the low risks exit, ₹4,500.',
            },
            {
              q: 'An insurer offers Policy A (premium ₹3,000, deductible ₹10,000) and Policy B (premium ₹6,000, no deductible). Careful drivers expect a 10% chance of a ₹10,000 accident; careless drivers expect 40%. Show that the menu screens.',
              solution: [
                'Take the careful driver: choosing A costs $3000 + 0.1 \\times 10000 = 4000$ rupees, while B costs ₹6,000; she picks A.',
                'Take the careless driver: choosing A costs $3000 + 0.4 \\times 10000 = 7000$ rupees, while B costs ₹6,000; he picks B.',
                'Check the separation: the two types pick different policies with no observation needed.',
                'Hence the menu is a screen — each type self-selects.',
              ],
              answer: 'Careful drivers pick A (₹4,000 under ₹6,000); careless drivers pick B (₹6,000 under ₹7,000).',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'In a pool of peaches (buyer value ₹4 lakh, seller value ₹3 lakh) and lemons (buyer value ₹1 lakh, seller value ₹0.5 lakh), find the smallest peach share for which the good-car market survives hidden quality, and test the share 0.8. (Exam-style.)',
              solution: [
                'Split the condition: peach owners stay only if the pooling price reaches ₹3 lakh.',
                'Take the pooling price at peach share $\\pi$: $\\bar{P} = 4\\pi + 1(1-\\pi) = 1 + 3\\pi$.',
                'Set $1 + 3\\pi \\ge 3$, so $\\pi \\ge \\frac{2}{3}$: the pool needs at least two-thirds peaches.',
                'Check $\\pi = 0.8$: $\\bar{P} = 1 + 3(0.8) = 3.4$ lakh, which clears ₹3 lakh.',
                'Hence it survives at 0.8 with pooling price ₹3.4 lakh, and collapses below two-thirds peaches.',
              ],
              answer: 'Survival needs a peach share of at least 2/3; at 0.8, the pooling price ₹3.4 lakh keeps peaches in.',
              figures: [
                {
                  caption: 'At a peach share of 0.8 the pooling price is ₹3.4 lakh, which clears the ₹3 lakh reservation of peach owners, so the good-car market survives with quality hidden.',
                  svg: '<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" width="100%" role="img" aria-label="Number line from zero to four lakh rupees: peach sellers need three lakh; the pooling price at peach share 0.8 is 3.4 lakh, above the threshold"><line x1="30" y1="100" x2="335" y2="100" stroke="#1e293b" stroke-width="1.8"/><polygon points="335,100 327,96 327,104" fill="#1e293b"/><g stroke="#1e293b" stroke-width="1.2"><line x1="30" y1="96" x2="30" y2="104"/><line x1="105" y1="96" x2="105" y2="104"/><line x1="180" y1="96" x2="180" y2="104"/><line x1="255" y1="96" x2="255" y2="104"/><line x1="330" y1="96" x2="330" y2="104"/></g><g font-family="sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="30" y="118">0</text><text x="105" y="118">1</text><text x="180" y="118">2</text><text x="255" y="118">3</text><text x="330" y="118">4</text></g><line x1="255" y1="60" x2="255" y2="99" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 3"/><text x="255" y="52" font-family="sans-serif" font-size="10.5" fill="#dc2626" text-anchor="middle">good seller needs ₹3</text><circle cx="285" cy="100" r="4.5" fill="#2563eb"/><text x="285" y="78" font-family="sans-serif" font-size="10.5" fill="#2563eb" text-anchor="middle">pooling ₹3.4 (π = 0.8)</text><text x="185" y="134" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">price (₹ lakh)</text></svg>',
                },
              ],
            },
            {
              q: 'Uninsured, a driver is careful and faces a 10% chance of a ₹2,00,000 accident. Fully insured, the same driver turns careless and faces 30%. Find the fair premium before and after the change in behaviour, and the insurer\'s expected loss if it prices at the careful premium.',
              solution: [
                'Take the careful case: the fair premium is $0.1 \\times 200000 = 20000$ rupees.',
                'Now, fully covered, the driver turns careless: the fair premium is $0.3 \\times 200000 = 60000$ rupees.',
                'Check the mispricing: charging ₹20,000 against expected claims of ₹60,000.',
                'So, the expected loss is $60000 - 20000 = 40000$ rupees per policy — moral hazard triples the risk.',
                'Hence the premium must rise to ₹60,000, or the cover must be made partial.',
              ],
              answer: 'Fair premium rises from ₹20,000 to ₹60,000; mispricing loses ₹40,000 per policy.',
            },
            {
              q: 'Distinguish adverse selection from moral hazard with one insurance example of each, and name one countermeasure for each, stating who moves first. (Exam-style.)',
              solution: [
                'Split by timing: adverse selection is hidden knowledge before the contract; moral hazard is hidden action after it.',
                'Take examples: only the sick buying a policy is selection; the insured driver speeding is hazard.',
                'Now, the countermeasures: the deductible menu screens, designed by the uninformed insurer; a no-claim bonus fights hazard by making the insured bear part of the loss.',
                'Check the direction: a signal, say a voluntary medical test, is sent by the informed side.',
                'Hence timing is the test, and who-moves-first separates signalling from screening.',
              ],
              answer: 'Adverse selection: pre-contract hidden knowledge, met by screening. Moral hazard: post-contract hidden action, met by incentive design.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson4: Lesson = {
  id: 'micro-the-remedy-register',
  number: '10.4',
  title: 'The Remedy Register',
  concepts: [
    'corrective tax and its full ledger',
    'Coase bargain and transaction costs',
    'tax versus standard under uncertainty',
    'revelation problem',
    'warranty as bond',
    'licence capture',
    'government failure',
  ],
  objectives: [
    'Compute the revenue, the surplus changes and the net welfare gain of a corrective tax',
    'Decide between a tax and a quantity standard by computing welfare in both cases',
    'Price the failure modes of public-good and information remedies',
    'Apply the comparative design rule: imperfect market against imperfect remedy',
  ],
  prerequisites: ['micro-externalities-priced', 'micro-public-goods-and-riders', 'micro-the-lemons-named'],
  blocks: [
    { kind: 'para', text: 'Lessons 10.1 to 10.3 priced three failures: the smoke a competitive market over-produces, the bridge it under-builds, the lemon lot where bad quality drives out good. Each lesson named its remedy in passing — tax the smoke, finance the bridge, disclose the lemons. This lesson opens the full register: every remedy with its arithmetic, and every remedy with its own failure mode. The government\'s medicine is itself costly, and the bill is payable in rupees.' },
    { kind: 'para', text: 'One rule governs everything that follows. A remedy is worth its price only if the corrected world still beats the uncorrected one after paying the remedy\'s own bill. So we price instruments exactly as Lesson 10.1 priced smoke: with demand curves, ledgers and deadweight triangles, never with slogans.' },
    { kind: 'heading', text: 'The Register, Priced' },
    { kind: 'para', text: 'The register matches failure families to instruments. A negative externality invites a corrective tax, a quantity standard, or a Coase bargain among the affected parties. A public good invites compulsory tax finance, or a technology that makes exclusion cheap. Information asymmetry invites mandatory disclosure, warranties posted as bonds, and licensing of sellers. And every instrument carries a named failure mode of its own: the bargain\'s transaction costs, the tax\'s revenue illusion, the standard\'s clumsiness, the levy\'s revelation problem, the disclosure\'s overload, the warranty\'s premium, the licence\'s capture.' },
    { kind: 'para', text: 'The map below shows the whole register at a glance. Read it left to right: the failure names the instrument, and the instrument names its own bill. The rest of the lesson simply walks the map\'s rows with the numbers attached.' },
    {
      kind: 'figure',
      caption: 'The remedy register. Each failure family (left) is matched to its instruments (middle), and each instrument to its characteristic failure mode (right), with the standing numbers riding along. The footer names government failure — the register\'s own final entry.',
      svg: '<svg viewBox="0 0 940 620" role="img" aria-label="Remedy register map matching failures to instruments and failure modes"><defs><marker id="regArrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/></marker></defs><text x="110" y="24" text-anchor="middle" font-size="12.5" font-weight="600" fill="#059669">FAILURE</text><text x="360" y="24" text-anchor="middle" font-size="12.5" font-weight="600" fill="#059669">REMEDY</text><text x="725" y="24" text-anchor="middle" font-size="12.5" font-weight="600" fill="#059669">COST OF THE REMEDY</text><rect x="20" y="50" width="180" height="160" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="110" y="118" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">Negative</text><text x="110" y="135" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">externality</text><text x="110" y="157" text-anchor="middle" font-size="10.5" fill="#64748b">Lesson 10.1: the smoke</text><rect x="250" y="50" width="220" height="46" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="360" y="68" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">Corrective tax ₹15</text><text x="360" y="84" text-anchor="middle" font-size="10.5" fill="#64748b">the Pigouvian entry</text><rect x="250" y="106" width="220" height="46" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="360" y="124" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">Quantity standard</text><text x="360" y="140" text-anchor="middle" font-size="10.5" fill="#64748b">cap the output at 32.5</text><rect x="250" y="162" width="220" height="46" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="360" y="180" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">Coase bargain</text><text x="360" y="196" text-anchor="middle" font-size="10.5" fill="#64748b">side payments among parties</text><rect x="530" y="50" width="390" height="46" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/><text x="725" y="68" text-anchor="middle" font-size="11.5" fill="#1e293b">Revenue ₹487.5 is a transfer, not a gain;</text><text x="725" y="84" text-anchor="middle" font-size="11.5" fill="#1e293b">the real gain is the ₹56.25 triangle</text><rect x="530" y="106" width="390" height="46" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/><text x="725" y="124" text-anchor="middle" font-size="11.5" fill="#1e293b">A uniform cap wastes ₹144 when costs differ;</text><text x="725" y="140" text-anchor="middle" font-size="11.5" fill="#1e293b">an unpriced cap hands out ₹487.5 of quota rent</text><rect x="530" y="162" width="390" height="46" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/><text x="725" y="180" text-anchor="middle" font-size="11.5" fill="#1e293b">Transaction costs: three affected parties</text><text x="725" y="196" text-anchor="middle" font-size="11.5" fill="#1e293b">can strike the deal; a million cannot</text><rect x="20" y="216" width="180" height="106" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="110" y="262" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">Public good</text><text x="110" y="284" text-anchor="middle" font-size="10.5" fill="#64748b">Lesson 10.2: the bridge</text><rect x="250" y="216" width="220" height="46" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="360" y="234" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">Tax finance</text><text x="360" y="250" text-anchor="middle" font-size="10.5" fill="#64748b">a ₹3,000 levy on each household</text><rect x="250" y="276" width="220" height="46" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="360" y="294" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">Excludability technology</text><text x="360" y="310" text-anchor="middle" font-size="10.5" fill="#64748b">encryption, tolling</text><rect x="530" y="216" width="390" height="46" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/><text x="725" y="234" text-anchor="middle" font-size="11.5" fill="#1e293b">Revelation problem: declarations of</text><text x="725" y="250" text-anchor="middle" font-size="11.5" fill="#1e293b">₹8,997 fail the ₹9,000 test</text><rect x="530" y="276" width="390" height="46" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/><text x="725" y="294" text-anchor="middle" font-size="11.5" fill="#1e293b">The club good serves members, not</text><text x="725" y="310" text-anchor="middle" font-size="11.5" fill="#1e293b">everyone — exclusion has a cost</text><rect x="20" y="330" width="180" height="160" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="110" y="392" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">Information</text><text x="110" y="409" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">asymmetry</text><text x="110" y="431" text-anchor="middle" font-size="10.5" fill="#64748b">Lesson 10.3: the lemons</text><rect x="250" y="330" width="220" height="46" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="360" y="348" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">Mandatory disclosure</text><text x="360" y="364" text-anchor="middle" font-size="10.5" fill="#64748b">state the facts</text><rect x="250" y="386" width="220" height="46" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="360" y="404" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">Warranty as bond</text><text x="360" y="420" text-anchor="middle" font-size="10.5" fill="#64748b">guarantee the quality</text><rect x="250" y="442" width="220" height="46" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="360" y="460" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">Licensing</text><text x="360" y="476" text-anchor="middle" font-size="10.5" fill="#64748b">screen the sellers</text><rect x="530" y="330" width="390" height="46" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/><text x="725" y="348" text-anchor="middle" font-size="11.5" fill="#1e293b">Overload: forty pages bury</text><text x="725" y="364" text-anchor="middle" font-size="11.5" fill="#1e293b">the three facts that matter</text><rect x="530" y="386" width="390" height="46" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/><text x="725" y="404" text-anchor="middle" font-size="11.5" fill="#1e293b">The bond premium of ₹2,500 rides</text><text x="725" y="420" text-anchor="middle" font-size="11.5" fill="#1e293b">into the price of every honest car</text><rect x="530" y="442" width="390" height="46" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/><text x="725" y="460" text-anchor="middle" font-size="11.5" fill="#1e293b">Capture: the ₹2,400 rent is the pot</text><text x="725" y="476" text-anchor="middle" font-size="11.5" fill="#1e293b">that keeps the board friendly</text><line x1="200" y1="130" x2="246" y2="73" stroke="#d97706" stroke-width="1.4" marker-end="url(#regArrow)"/><line x1="200" y1="130" x2="246" y2="129" stroke="#d97706" stroke-width="1.4" marker-end="url(#regArrow)"/><line x1="200" y1="130" x2="246" y2="185" stroke="#d97706" stroke-width="1.4" marker-end="url(#regArrow)"/><line x1="200" y1="269" x2="246" y2="239" stroke="#d97706" stroke-width="1.4" marker-end="url(#regArrow)"/><line x1="200" y1="269" x2="246" y2="299" stroke="#d97706" stroke-width="1.4" marker-end="url(#regArrow)"/><line x1="200" y1="410" x2="246" y2="353" stroke="#d97706" stroke-width="1.4" marker-end="url(#regArrow)"/><line x1="200" y1="410" x2="246" y2="409" stroke="#d97706" stroke-width="1.4" marker-end="url(#regArrow)"/><line x1="200" y1="410" x2="246" y2="465" stroke="#d97706" stroke-width="1.4" marker-end="url(#regArrow)"/><line x1="470" y1="73" x2="526" y2="73" stroke="#d97706" stroke-width="1.4" marker-end="url(#regArrow)"/><line x1="470" y1="129" x2="526" y2="129" stroke="#d97706" stroke-width="1.4" marker-end="url(#regArrow)"/><line x1="470" y1="185" x2="526" y2="185" stroke="#d97706" stroke-width="1.4" marker-end="url(#regArrow)"/><line x1="470" y1="239" x2="526" y2="239" stroke="#d97706" stroke-width="1.4" marker-end="url(#regArrow)"/><line x1="470" y1="299" x2="526" y2="299" stroke="#d97706" stroke-width="1.4" marker-end="url(#regArrow)"/><line x1="470" y1="353" x2="526" y2="353" stroke="#d97706" stroke-width="1.4" marker-end="url(#regArrow)"/><line x1="470" y1="409" x2="526" y2="409" stroke="#d97706" stroke-width="1.4" marker-end="url(#regArrow)"/><line x1="470" y1="465" x2="526" y2="465" stroke="#d97706" stroke-width="1.4" marker-end="url(#regArrow)"/><rect x="20" y="512" width="900" height="92" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/><text x="470" y="540" text-anchor="middle" font-size="13" font-weight="600" fill="#dc2626">GOVERNMENT FAILURE — the register\'s own entry</text><text x="470" y="564" text-anchor="middle" font-size="11.5" fill="#1e293b">Information gaps inside the bureaucracy · capture by the regulated · deadweight of clumsy instruments</text><text x="470" y="586" text-anchor="middle" font-size="11.5" fill="#1e293b">Design rule: compare the imperfect market with the imperfect remedy — never with perfection.</text></svg>',
    },
    { kind: 'heading', text: 'The Corrective Tax, With Its Full Ledger' },
    { kind: 'para', text: 'Recall the standing case of Lesson 10.1. Demand for the smoked good is $P = 90 - Q$, competitive supply is $P = 10 + Q$, and the smoke inflicts a flat marginal damage of ₹15 per unit. The unregulated market clears 40 units at ₹50. At that last unit the buyer\'s ₹50 just covers the seller\'s marginal cost of ₹50 — and the ₹15 of harm rides free.' },
    { kind: 'para', text: 'The corrective attack is a per-unit tax equal to the marginal damage, levied on sellers. The tax drives a wedge: buyers pay one price, sellers keep another, and the wedge is the tax. Output must fall until the buyer\'s price covers the seller\'s marginal cost plus the tax — private cost finally carrying the damage.' },
    { kind: 'callout', tone: 'definition', title: 'The corrective (Pigouvian) tax', text: 'A per-unit levy on a harmful activity is said to be corrective if it is set equal to the marginal external damage evaluated at the efficient quantity. Thus, $t^{*} = MD(Q^{*})$ — here $t^{*} = 15$, since the damage is a flat ₹15 at every quantity.' },
    { kind: 'equation', latex: 'P_{\\text{buyer}} - P_{\\text{seller}} = t', note: 'the wedge, in ₹ per unit, between what buyers pay and what sellers keep.' },
    {
      kind: 'derivation',
      title: 'Where the Fifteen-Rupee Tax Lands',
      statement: 'the new quantity and the two prices after a ₹15 tax on sellers',
      steps: [
        { label: 'Name the equilibrium condition', formula: '90 - Q = 10 + Q + t', explanation: 'sellers must receive their supply price plus the tax, while buyers pay the demand price.' },
        { label: 'Insert the tax', formula: '90 - Q = 25 + Q', explanation: 'with $t = 15$ the supply-plus-tax line is $25 + Q$.' },
        { label: 'Solve for quantity', formula: '2Q = 65 \\Rightarrow Q = 32.5', explanation: 'output falls from 40 to 32.5 units.' },
        { label: 'Split the price', formula: 'P_{\\text{buyer}} = 57.5, \\quad P_{\\text{seller}} = 42.5', explanation: 'the buyer pays the demand price at 32.5; the seller keeps $57.5 - 15 = 42.5$, which lies on the supply curve.' },
      ],
      result: 'A ₹15 tax pulls output from 40 to $Q = 32.5$, with buyers at ₹57.5 and sellers at ₹42.5.',
    },
    {
      kind: 'example',
      title: 'The full ledger of the ₹15 tax',
      steps: [
        'Setup: before the tax, consumer surplus is $\\frac{1}{2} \\times 40 \\times 40 = 800$ and producer surplus is also ₹800, while damage is $15 \\times 40 = 600$ — total surplus ₹1,000.',
        'Tax outcome: quantity 32.5, buyers at ₹57.5, sellers at ₹42.5, and treasury revenue $15 \\times 32.5 = 487.5$.',
        'Take consumer surplus: $\\frac{1}{2} \\times 32.5 \\times 32.5 = 528.125$, a fall of ₹271.875.',
        'Take producer surplus: the same triangle above supply, ₹528.125, also a fall of ₹271.875.',
        'Take the damage: it falls to $15 \\times 32.5 = 487.5$, a relief of ₹112.5.',
        'Hence the net change is $-271.875 - 271.875 + 487.5 + 112.5 = +56.25$: total surplus rises from ₹1,000 to ₹1,056.25.',
      ],
      answer: 'Revenue ₹487.5, all of it a transfer; net welfare gain ₹56.25.',
    },
    { kind: 'callout', tone: 'warn', title: 'Revenue is not gain', text: 'The ₹487.5 the tax collects is not a welfare gain: it is a transfer from buyers and sellers to the treasury, spendable exactly once. The genuine gain is the ₹56.25 of over-production eliminated. Counting both — the classic examination error — doubles the remedy\'s value at a stroke.' },
    {
      kind: 'derivation',
      title: 'The Recovered Triangle',
      statement: 'why the net gain of the correction is exactly ₹56.25',
      steps: [
        { label: 'Measure the gap at the old quantity', formula: 'MB(40) = 50, \\quad MSC(40) = 65', explanation: 'the fortieth unit yields ₹50 of benefit but ₹65 of social cost: a ₹15 gap.' },
        { label: 'Measure the gap at the new quantity', formula: 'MB(32.5) = MSC(32.5) = 57.5', explanation: 'at the corrected quantity the gap is zero.' },
        { label: 'Add up the shrinking gap', formula: '\\Delta W = \\frac{1}{2} \\times 15 \\times (40 - 32.5)', explanation: 'the gap falls linearly from ₹15 to zero over the 7.5 units no longer produced.' },
      ],
      result: '$\\Delta W = \\frac{1}{2} \\times 15 \\times 7.5 = 56.25$ — the deadweight triangle the tax recovers.',
    },
    { kind: 'formula', name: 'Corrective tax rule', latex: 't^{*} = MD(Q^{*})', note: 'set the per-unit levy equal to marginal damage at the efficient quantity; flat damage makes it quantity-free — ₹15 at every Q.' },
    { kind: 'formula', name: 'Recovered deadweight triangle', latex: '\\Delta W = \\frac{1}{2} \\times t^{*} \\times \\Delta Q', note: 'half the tax times the quantity change: 56.25 in the standing case.' },
    { kind: 'terms', items: [
      { term: 'Corrective (Pigouvian) tax', def: 'A per-unit levy set equal to marginal external damage at the efficient quantity, so private cost carries the harm: $t^{*} = MD(Q^{*})$.' },
      { term: 'Quantity standard', def: 'A legal cap on the level of a harmful activity; it fixes the quantity and lets the shadow price of permission find itself.' },
      { term: 'Quota rent', def: 'The scarcity value a quantity cap creates — here ₹15 per permit, ₹487.5 in all — grabbed by permit holders unless the cap is auctioned.' },
      { term: 'Marginal damage curve', def: 'The extra harm caused by the last unit of the activity; its slope — flat or steep — decides the choice between tax and standard.' },
      { term: 'Coase theorem', def: 'With well-defined rights and zero transaction costs, private bargaining over an externality reaches the efficient quantity regardless of who holds the rights.' },
      { term: 'Transaction costs', def: 'The costs of finding, negotiating with and enforcing against every affected party; the practical limit that kills bargains among millions.' },
    ] },
    { kind: 'heading', text: 'The Coase Alternative, With Its Own Arithmetic' },
    { kind: 'para', text: 'Before any government opens the register, the affected parties might simply deal. The 7.5 units beyond the efficient 32.5 yield their producers a private net benefit of ₹56.25 in total — the area between demand and supply from 32.5 to 40 — while inflicting $15 \\times 7.5 = 112.5$ of harm. That asymmetry is the raw material of a bargain, and its size does not depend on who owns the air.' },
    { kind: 'para', text: 'Assign the right to clean air to the victims, and the factory must buy permission; assign it to the factory, and the victims must buy restraint. Either way, if the bargain can be struck, output stops at exactly 32.5: only the units whose benefit exceeds their harm get traded away, and only the payment changes hands differently.' },
    { kind: 'callout', tone: 'definition', title: 'The Coase theorem', text: 'A bargain over an externality is said to be Coasean if property rights over the harm are well defined and every affected party can negotiate and enforce at negligible cost. Thus, with transaction costs of zero, bargaining delivers the efficient quantity $Q^{*}$ whatever the initial assignment of rights.' },
    { kind: 'para', text: 'For example, the standing case permits three bargains:' },
    { kind: 'list', ordered: true, marker: 'roman', items: [
      'Rights to the victims, factory paying: permission to run the last 7.5 units is worth ₹56.25 to the factory but costs ₹112.5 in harm, so no offer can clear. Output stays at 32.5 — efficient by refusal.',
      'Rights to the factory, victims paying: the victims will pay up to ₹112.5 to stop those units, the factory will accept anything above ₹56.25, and a payment of ₹84 splits the surplus — the factory nets $84 - 56.25 = 27.75$, the victims net $112.5 - 84 = 28.5$. Output settles at 32.5 again.',
      'Either assignment, same quantity: the joint gain from reaching 32.5 is $112.5 - 56.25 = 56.25$, and only its division depends on who holds the right.',
    ] },
    { kind: 'para', text: 'The theorem\'s fine print is the whole story. Three affected parties — one factory, two fisheries — means one table, one draft, one enforcement pact; suppose arranging it costs ₹20 in tea and paperwork, comfortably inside the ₹56.25 surplus. A million affected parties — one smokestack over one city — means a million signatures at even ₹1 each: ₹10,00,000 of transaction cost against ₹56.25 of surplus. That bargain is dead on arrival, and the register\'s tax or standard must do the work instead.' },
    { kind: 'callout', tone: 'historical', title: 'Pigou, Coase, Weitzman', text: 'A. C. Pigou\'s The Economics of Welfare (1920) supplied the corrective tax; Ronald Coase\'s 1960 essay The Problem of Social Cost supplied the bargain and its transaction-cost limit; Martin Weitzman\'s 1974 paper Prices vs. Quantities supplied the choice rule computed below. Three papers, one register.' },
    { kind: 'heading', text: 'A Standard or a Tax? Two Computed Cases' },
    { kind: 'para', text: 'For the smoke, the register offers two instruments: the corrective tax and the quantity standard — regulation proper, the command-and-control entry. The difference is which margin each fixes. A standard fixes the quantity and lets the shadow price of permission find itself; a tax fixes the price wedge and lets the quantity find itself. The choice hinges on two things: which side of the market the authority knows better, and the shape of the marginal damage curve.' },
    { kind: 'para', text: 'Case A — flat damage, known costs — is the standing case itself, and the two instruments are twins. A tax of ₹15 and a cap of 32.5 units each land the market on $Q = 32.5$ with buyers at ₹57.5, sellers at ₹42.5 and total surplus at ₹1,056.25. The only difference is the ₹487.5: under the tax it is treasury revenue; under an unpriced cap it becomes a quota rent of ₹15 per permit, grabbed by whoever holds the permits. Auction the permits and even that difference vanishes.' },
    { kind: 'para', text: 'Case B — steep damage, unknown costs — is where the twins part. Keep demand at $P = 90 - Q$, but let marginal damage rise steeply, $MD = 3Q$, and let marginal cost be $10 + Q$ or $30 + Q$ as the world turns out cheap or dear — each equally likely, and known only to the firms. A clairvoyant authority would allow 16 units in the cheap world and 12 in the dear one, worth ₹640 and ₹360 of surplus.' },
    { kind: 'para', text: 'A real authority must pick one instrument before the world shows its hand. The best single cap turns out to be 14 units; the best single tax turns out to be ₹42, which firms answer with 19 units when costs are low and 9 when high. The derivation prices both misses.' },
    {
      kind: 'derivation',
      title: 'The Standard\'s Edge in Case B',
      statement: 'expected welfare under the best cap against the best tax when damage is steep',
      steps: [
        { label: 'Write the surplus in each state', formula: 'W_{L}(Q) = 80Q - 2.5Q^{2}, \\quad W_{H}(Q) = 60Q - 2.5Q^{2}', explanation: 'integrate marginal benefit minus marginal cost minus damage $3Q$ in the cheap and dear cost states; the peaks sit at 16 and 12 units.' },
        { label: 'Find the best cap', formula: 'E[W] = 70\\hat{Q} - 2.5\\hat{Q}^{2} \\Rightarrow \\hat{Q} = 14', explanation: 'expected welfare is a parabola in the single cap; its vertex sits at $70/5 = 14$ units.' },
        { label: 'Find the best tax', formula: 'Q_{L} = \\frac{80 - t}{2}, \\quad Q_{H} = \\frac{60 - t}{2} \\Rightarrow t = 42', explanation: 'firms answer a tax along their own cost curves, so output is 19 in the cheap state and 9 in the dear one.' },
        { label: 'Score both instruments', formula: 'E[W]_{\\text{tax}} = 477.5, \\quad E[W]_{\\text{cap}} = 490', explanation: 'against the clairvoyant 500, the cap loses ₹10 per state and the tax loses ₹22.5 per state.' },
      ],
      result: 'With steep damage the cap\'s expected welfare is ₹490 against the tax\'s ₹477.5 — the standard wins by ₹12.5.',
    },
    { kind: 'para', text: 'The figure below draws both cases. In panel A the flat ₹15 damage lets the tax and the cap coincide. In panel B the steep damage curve makes quantity the margin the authority dare not miss: the cap errs by 2 units either way, the tax by 3, and the welfare gap is ₹10 against ₹22.5 per state. Reverse one assumption — flatten the damage curve, as the exercise set does — and the verdict reverses with it.' },
    {
      kind: 'figure',
      caption: 'Tax versus standard, drawn from the worked cases. Panel A: with flat damage of ₹15, the ₹15 tax and the 32.5 cap coincide — the shaded triangle is the ₹56.25 gain, the bracket the wedge. Panel B: with steep damage, the optimum lies between 12 and 16 units (shaded band); the standard pins Q at 14 while the ₹42 tax lets output drift to 19 or 9. Steep damage punishes quantity drift — the standard wins, ₹490 to ₹477.5.',
      svg: '<svg viewBox="0 0 940 470" role="img" aria-label="Tax versus standard under flat and steep marginal damage"><text x="240" y="36" text-anchor="middle" font-size="13" font-weight="600" fill="#059669">A · Flat damage: tax and standard coincide</text><line x1="70" y1="380" x2="410" y2="380" stroke="#1e293b" stroke-width="1.6"/><line x1="70" y1="60" x2="70" y2="380" stroke="#1e293b" stroke-width="1.6"/><text x="76" y="74" font-size="11" fill="#1e293b">₹ per unit</text><text x="240" y="412" text-anchor="middle" font-size="11" fill="#1e293b">Q (units per week)</text><polygon points="214.5,160 342,220 342,100" fill="#94a3b8" fill-opacity="0.35"/><line x1="70" y1="348" x2="410" y2="188" stroke="#64748b" stroke-width="2"/><line x1="70" y1="228" x2="410" y2="68" stroke="#dc2626" stroke-width="2"/><line x1="70" y1="92" x2="410" y2="252" stroke="#334155" stroke-width="2"/><line x1="214.5" y1="160" x2="214.5" y2="380" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="372" y1="86" x2="372" y2="206" stroke="#dc2626" stroke-width="1.4"/><line x1="367" y1="86" x2="377" y2="86" stroke="#dc2626" stroke-width="1.4"/><line x1="367" y1="206" x2="377" y2="206" stroke="#dc2626" stroke-width="1.4"/><text x="380" y="150" font-size="11" fill="#dc2626">MD ₹15</text><line x1="214.5" y1="168" x2="214.5" y2="272" stroke="#7c3aed" stroke-width="1.6"/><polygon points="210.5,166 214.5,158 218.5,166" fill="#7c3aed"/><polygon points="210.5,274 214.5,282 218.5,274" fill="#7c3aed"/><text x="222" y="226" font-size="11.5" font-weight="600" fill="#7c3aed">tax = ₹15</text><circle cx="342" cy="220" r="3.5" fill="#1e293b"/><text x="346" y="238" font-size="11" fill="#1e293b">unregulated</text><circle cx="214.5" cy="160" r="3.5" fill="#1e293b"/><text x="285" y="178" font-size="10.5" font-weight="600" fill="#334155">₹56.25</text><text x="414" y="256" font-size="11.5" font-weight="600" fill="#334155">MB</text><text x="414" y="192" font-size="11.5" font-weight="600" fill="#64748b">MPC</text><text x="414" y="72" font-size="11.5" font-weight="600" fill="#dc2626">MSC</text><line x1="214.5" y1="380" x2="214.5" y2="386" stroke="#1e293b" stroke-width="1.2"/><text x="214.5" y="399" text-anchor="middle" font-size="10.5" fill="#1e293b">32.5</text><line x1="342" y1="380" x2="342" y2="386" stroke="#1e293b" stroke-width="1.2"/><text x="342" y="399" text-anchor="middle" font-size="10.5" fill="#1e293b">40</text><text x="64" y="164" text-anchor="end" font-size="10.5" fill="#1e293b">57.5</text><text x="64" y="224" text-anchor="end" font-size="10.5" fill="#1e293b">50</text><text x="64" y="284" text-anchor="end" font-size="10.5" fill="#1e293b">42.5</text><text x="720" y="36" text-anchor="middle" font-size="13" font-weight="600" fill="#059669">B · Steep damage: the standard wins</text><line x1="545" y1="380" x2="895" y2="380" stroke="#1e293b" stroke-width="1.6"/><line x1="545" y1="60" x2="545" y2="380" stroke="#1e293b" stroke-width="1.6"/><text x="551" y="74" font-size="11" fill="#1e293b">₹ per unit</text><text x="720" y="412" text-anchor="middle" font-size="11" fill="#1e293b">Q (units per week)</text><rect x="685" y="60" width="70" height="320" fill="#94a3b8" fill-opacity="0.22"/><line x1="606" y1="380" x2="870" y2="60" stroke="#dc2626" stroke-width="2"/><line x1="545" y1="348" x2="781" y2="60" stroke="#dc2626" stroke-width="2"/><line x1="545" y1="135" x2="895" y2="241" stroke="#334155" stroke-width="2"/><text x="899" y="245" font-size="11.5" font-weight="600" fill="#334155">MB</text><text x="551" y="364" font-size="11" fill="#dc2626">MSC high cost</text><text x="640" y="372" font-size="11" fill="#dc2626">MSC low cost</text><line x1="720" y1="100" x2="720" y2="380" stroke="#7c3aed" stroke-width="2.2"/><text x="690" y="92" text-anchor="middle" font-size="11" font-weight="600" fill="#7c3aed">standard: Q = 14</text><circle cx="685" cy="177" r="3.5" fill="#334155"/><circle cx="755" cy="199" r="3.5" fill="#334155"/><circle cx="632.5" cy="161" r="3.5" fill="#7c3aed"/><circle cx="807.5" cy="215" r="3.5" fill="#7c3aed"/><text x="566" y="190" font-size="10.5" fill="#7c3aed">tax → Q = 9</text><line x1="618" y1="184" x2="628" y2="168" stroke="#7c3aed" stroke-width="1"/><text x="790" y="262" font-size="10.5" fill="#7c3aed">tax → Q = 19</text><line x1="820" y1="252" x2="811" y2="222" stroke="#7c3aed" stroke-width="1"/><line x1="632.5" y1="380" x2="632.5" y2="386" stroke="#1e293b" stroke-width="1.2"/><text x="632.5" y="399" text-anchor="middle" font-size="10.5" fill="#1e293b">9</text><line x1="685" y1="380" x2="685" y2="386" stroke="#1e293b" stroke-width="1.2"/><text x="685" y="399" text-anchor="middle" font-size="10.5" fill="#1e293b">12</text><line x1="720" y1="380" x2="720" y2="386" stroke="#1e293b" stroke-width="1.2"/><text x="720" y="399" text-anchor="middle" font-size="10.5" fill="#1e293b">14</text><line x1="755" y1="380" x2="755" y2="386" stroke="#1e293b" stroke-width="1.2"/><text x="755" y="399" text-anchor="middle" font-size="10.5" fill="#1e293b">16</text><line x1="807.5" y1="380" x2="807.5" y2="386" stroke="#1e293b" stroke-width="1.2"/><text x="807.5" y="399" text-anchor="middle" font-size="10.5" fill="#1e293b">19</text></svg>',
    },
    { kind: 'callout', tone: 'insight', title: 'Fix the margin you dare not miss', text: 'When marginal damage is steep, a quantity error is expensive: pin the quantity with a standard. When marginal damage is flat, a price error is cheap: pin the wedge with a tax and let quantity find itself. The rule also answers the knowledge question — a tax delegates the quantity choice to firms, who know their own costs; a standard keeps it with the authority.' },
    { kind: 'formula', name: 'Instrument choice rule', latex: '\\text{slope}(MD) = 3 > 2 = \\text{slope}(MB - MPC) \\Rightarrow \\text{standard}', note: 'steep damage favours the quantity instrument; flat damage reverses the verdict, as the exercise set computes.' },
    { kind: 'callout', tone: 'exam', title: 'Examination pointers', text: 'Exam-style questions on market failure circle three register facts: that tax revenue is a transfer while the deadweight triangle is the gain; that the Coase bargain\'s limit is transaction costs, not the assignment of rights; and that steep damage favours standards while flat damage favours taxes. Drill the ₹490-versus-₹477.5 comparison until it is automatic.' },
    { kind: 'heading', text: 'Public Goods: Tax Finance and the Revelation Problem' },
    { kind: 'para', text: 'Lesson 10.2 priced the free rider: a good nobody can be excluded from is under-funded by voluntary payment, and a worthy bridge stayed unbuilt. That arithmetic belongs to its lesson; here we price the register\'s entry against it: finance the bridge out of compulsory taxation, which cannot be free-ridden.' },
    { kind: 'para', text: 'Suppose the bridge of that lesson\'s arithmetic: it costs ₹9,000 and serves three households, each valuing it at ₹4,000 — a total of ₹12,000, so it is plainly worth building. An equal levy of ₹3,000 per household builds it, and each household nets $4{,}000 - 3{,}000 = 1{,}000$. The remedy works — provided the authority can observe who values what.' },
    {
      kind: 'example',
      title: 'The bridge that died of modesty',
      steps: [
        'Setup: the town announces that the bridge is built only if declared valuations reach ₹9,000, with each household taxed its declaration.',
        'Take each household\'s temptation: declare just under the expected share — ₹2,999 — hoping the others\' declarations carry the project.',
        'Check the outcome: all three declare ₹2,999, so the declared total is $3 \\times 2{,}999 = 8{,}997 < 9{,}000$.',
        'So the project dies: each household forfeits its ₹1,000 net gain, and the town burns ₹3,000 of real surplus.',
        'Hence the remedy fails on the very information it presupposes: the valuations that price a fair levy are the valuations taxpayers will not truthfully reveal.',
      ],
      answer: 'Declared ₹8,997 falls short of ₹9,000: unbuilt, ₹3,000 of surplus lost.',
    },
    { kind: 'para', text: 'Levies engineered to make truthful telling the best reply do exist — the family named for Clarke and Groves — but they are delicate and rarely survive a town meeting. The register\'s second entry sidesteps finance by changing the good itself: encryption turned broadcast into a club good, the signal staying non-rival while only key-holders decode it; electronic tolling collapsed the cost of excluding a driver, turning an open road into a tollable one. The remedy is technology, and its failure mode is the excluded user — a club good serves members, not everyone.' },
    { kind: 'terms', items: [
      { term: 'Revelation problem', def: 'Each citizen\'s valuation of a public good is private information, so taxes keyed to declarations invite systematic understatement.' },
      { term: 'Club good', def: 'A good made excludable but still non-rival; encryption and tolling convert public goods into club goods.' },
      { term: 'Mandatory disclosure', def: 'A rule forcing the informed side of a transaction to reveal the facts; it fails when overload buries the pivotal ones.' },
      { term: 'Disclosure overload', def: 'The failure mode of mandatory disclosure: so much is revealed that scarce attention finds nothing.' },
      { term: 'Warranty as bond', def: 'A guarantee whose expected payout only a high-quality seller can afford; it prices credibility and separates types.' },
      { term: 'Licence capture', def: 'The redirecting of a licensing board by incumbents, so the quality floor becomes an entry quota that creates rents.' },
      { term: 'Government failure', def: 'The remedy\'s own costs — information gaps, capture and clumsy instruments — exceeding the market failure they were meant to treat.' },
    ] },
    { kind: 'heading', text: 'Information Remedies and Their Bills' },
    { kind: 'para', text: 'Lesson 10.3 left the lemon lot priced: asymmetric information can thin a market until only lemons trade. The register answers with three instruments, each arriving with a bill. Mandatory disclosure forces the informed side to reveal — the seller states the accident history, the fund publishes its fees. Its failure mode is overload: the buyer\'s attention is a scarce good, and a prospectus of forty disclosures buries the three that matter. Information supplied is not information received.' },
    { kind: 'para', text: 'The second instrument is the warranty posted as a bond. A seller who knows his car is good can afford to guarantee it; a seller who knows it is a lemon cannot, because the guarantee is a promise to pay for his own bad news. The warranty\'s price is therefore its message — and, as the arithmetic shows, the message is not free even for the honest seller.' },
    {
      kind: 'example',
      title: 'The warranty as a bond, priced',
      steps: [
        'Setup: suppose good cars break down within a year with probability 0.10 and lemons with probability 0.60, and a repair costs ₹20,000.',
        'Take the expected payout on a good car: $0.10 \\times 20{,}000 = 2{,}000$.',
        'Take the expected payout on a lemon: $0.60 \\times 20{,}000 = 12{,}000$.',
        'So a competitive insurer charges the good car ₹2,000 plus a ₹500 load: a premium of ₹2,500.',
        'Check the lemon\'s mimicry: selling with the warranty collects ₹2,500 and expects to pay ₹12,000, a loss of $12{,}000 - 2{,}500 = 9{,}500$. He will not mimic.',
        'Hence the warranty separates the types — but every honest seller pays ₹2,500 for the privilege of being believed, and the bond\'s price rides into the price of every good car.',
      ],
      answer: 'Good-car payout ₹2,000, premium ₹2,500; the lemon\'s mimicking loss ₹9,500.',
    },
    { kind: 'para', text: 'The third instrument is licensing: let only the competent sell. Its failure mode is the register\'s most expensive one — licence capture. A board that screens quality can also ration entry, and incumbents will pay handsomely to have it do so: the quality floor quietly becomes a quota.' },
    {
      kind: 'example',
      title: 'The licence cap, priced',
      steps: [
        'Setup: take an assumed city where rides are demanded at $P = 160 - Q$ and cost ₹60 each to supply, with free entry driving price to marginal cost.',
        'Free entry: $160 - Q = 60$ gives 100 rides at ₹60.',
        'Now the board caps licences at 60: quantity is 60 and price rises to $160 - 60 = 100$.',
        'So each licence earns a rent of $100 - 60 = 40$ per ride: $40 \\times 60 = 2{,}400$ per period.',
        'Take the deadweight loss: the usual triangle, $\\frac{1}{2} \\times 40 \\times 40 = 800$ per period.',
        'Hence the ₹2,400 rent is a standing pot — precisely what incumbents will spend, period after period, to keep the board friendly. Capture is not an accident of licensing; it is the arithmetic of licensing.',
      ],
      answer: 'Price ₹100; licence rent ₹2,400; deadweight loss ₹800 per period.',
    },
    {
      kind: 'table',
      caption: 'The register with every instrument\'s bill attached',
      head: ['Failure', 'Instrument', 'The instrument\'s own failure mode'],
      rows: [
        ['Negative externality', 'Corrective tax ₹15', 'Revenue ₹487.5 is a transfer; a wrong rate lands the wrong Q'],
        ['Negative externality', 'Quantity standard (cap 32.5)', 'A uniform cap wastes ₹144 when costs differ; an unpriced cap creates quota rents'],
        ['Negative externality', 'Coase bargain', 'Transaction costs: three affected parties deal, a million cannot'],
        ['Public good', 'Tax finance ₹3,000 each', 'Revelation problem: declarations of ₹8,997 fail the ₹9,000 test'],
        ['Public good', 'Excludability technology', 'Encryption and tolling exclude the non-payer — and everyone else'],
        ['Information asymmetry', 'Mandatory disclosure', 'Overload: forty pages bury the three facts that matter'],
        ['Information asymmetry', 'Warranty as bond', 'The ₹2,500 premium prices credibility into every honest car'],
        ['Information asymmetry', 'Licensing', 'Capture: the ₹2,400 rent is the pot that buys the board'],
      ],
    },
    { kind: 'heading', text: 'Government Failure: The Register Turns on Itself' },
    { kind: 'para', text: 'The register\'s last entry is its own name for itself: government failure. The remedies carry costs that can exceed the failures they treat. Start with information gaps: Case B\'s authority needed to know the damage curve and the cost state, knew neither for certain, and paid ₹12.5 per period for the wrong guess. A bureaucracy does not know what the market also fails to tell it.' },
    { kind: 'para', text: 'Continue with capture: the licence board\'s ₹2,400 rent showed the mechanism, since the regulated party has a concentrated stake in the rule and will out-spend a diffuse public to write it. And finish with clumsy instruments: a uniform standard applied where costs differ spends real money for nothing. The same 24-unit cleanup that costs ₹432 when marginal costs are equalised costs ₹576 under a flat 12-each order — ₹144 of pure clumsiness, computed in the exercise set.' },
    { kind: 'para', text: 'What survives all of this is a design rule, and it is comparative, not utopian:' },
    { kind: 'list', ordered: true, marker: 'decimal', items: [
      'Name the failure precisely: which margin is wrong, and by how many rupees.',
      'Price the remedy\'s own bill: revenue illusions, transaction costs, premiums, rents, deadweight of clumsy design.',
      'Ask what the authority actually knows: costs, damage, or neither.',
      'Compare the imperfect market with the imperfect remedy, and pick the cheaper imperfection.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'Never compare with perfection', text: 'The register\'s honest design rule: the choice is never between a failed market and a perfect remedy. It is between an imperfect market and an imperfect government — the smoke against the ₹15 tax that misses it, the lemons against the ₹2,500 bond premium. Judge the remedy against the disease, not against heaven.' },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'In the standing case the ₹15 tax collects ₹487.5 of revenue while raising total surplus by only ₹56.25. The gap exists because:',
          options: [
            'revenue is a transfer to the treasury; only the eliminated deadweight triangle is a net gain',
            'the tax destroys ₹431.25 of consumer and producer surplus',
            'treasury revenue must be subtracted from welfare, not added',
            'the remaining damage of ₹487.5 cancels the revenue',
          ],
          answer: 0,
          explain: 'The ledger reads: buyers −271.875, sellers −271.875, revenue +487.5, damage −112.5; net +56.25, so option (0). Option (1) invents a number — the private loss is ₹543.75 and most of it returns as revenue. Option (2) is wrong because revenue is part of surplus. Option (3) notes a coincidence — both sides equal 15 × 32.5 — but the ledger uses the ₹112.5 damage relief, not the level.',
        },
        {
          q: 'A plant\'s smoke spreads over ten lakh residents, each harmed slightly; organising every resident costs ₹1. The Coase route fails mainly because:',
          options: [
            'residents cannot hold property rights in clean air',
            'each resident\'s harm is below the corrective tax',
            'the ₹10,00,000 transaction cost swamps the bargain\'s small surplus',
            'the efficient quantity is zero when many are harmed',
          ],
          answer: 2,
          explain: 'With a million parties, finding, negotiating with and enforcing against everyone costs more than any plausible surplus — the theorem\'s named limit, so (2). Option (0) fails: rights can be assigned; the bargaining is the problem. Option (1) confuses the tiny per-resident harm with the total. Option (3) fails: efficiency compares marginal harm with marginal benefit, not headcount.',
        },
        {
          q: 'Emissions do steeply rising marginal damage, and the authority knows firms\' abatement costs poorly. Which register entry should it prefer?',
          options: [
            'A tax, because price instruments always dominate',
            'A standard, because quantity error is the costly error on a steep damage curve',
            'A tax, because its revenue can fund monitoring',
            'A standard, because taxes leave quantity unchanged',
          ],
          answer: 1,
          explain: 'Case B computed it: the standard lost ₹10 per state against the tax\'s ₹22.5, so (1). Option (0) overclaims — flat damage reverses the ranking. Option (2) confuses the revenue\'s use with the allocation itself. Option (3) contradicts the standing case, where the ₹15 tax moved Q from 40 to 32.5.',
        },
        {
          q: 'A ₹9,000 bridge would serve three households each valuing it at ₹4,000. The town builds only if declared valuations reach ₹9,000; every household declares ₹2,999. The project dies of:',
          options: [
            'a negative net value',
            'unfair tax shares',
            'excludability technology',
            'the revelation problem: each understates, hoping others pay',
          ],
          answer: 3,
          explain: 'True value is ₹12,000 against ₹9,000 of cost, so option (0) fails; the declarations of ₹8,997 are what miss the test. Option (1) fails: the shares would be equal and affordable. Option (2) is irrelevant — no exclusion is involved. The systematic understatement is the revelation problem, (3).',
        },
        {
          q: 'Rides are demanded at $P = 160 - Q$ with marginal cost ₹60. Free entry gives 100 rides; a board caps licences at 60. The rent and the deadweight loss per period are:',
          options: [
            'rent ₹1,600, deadweight loss ₹400',
            'rent ₹4,000, deadweight loss ₹800',
            'rent ₹2,400, deadweight loss ₹800',
            'rent ₹2,400, deadweight loss zero',
          ],
          answer: 2,
          explain: 'Price rises to 160 − 60 = 100; rent is (100 − 60) × 60 = 2,400; the deadweight triangle is half of 40 × 40 = 800, so (2). Option (1) multiplies by the free-entry quantity. Option (0) halves both numbers. Option (3) forgets that the rent, though a transfer, sits on top of a real triangle.',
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
              q: 'The standing case has demand $P = 90 - Q$, supply $P = 10 + Q$ and flat marginal damage of ₹15. The 7.5 units beyond $Q = 32.5$ yield producers a private net benefit of ₹56.25 and inflict harm of ₹112.5. Find the payment range within which the victims can buy the factory down to 32.5 units, the bargain\'s joint surplus, and the largest transaction cost the bargain can bear.',
              solution: [
                'Split the stakes: stopping the units saves the victims ₹112.5 of harm and costs the factory ₹56.25 of private surplus.',
                'Take the payment $F$ from victims to factory: a deal needs $56.25 \\le F \\le 112.5$.',
                'Check the midpoint $F = 84$: the factory nets $84 - 56.25 = 27.75$ and the victims net $112.5 - 84 = 28.5$, together the whole surplus.',
                'So the joint surplus is $112.5 - 56.25 = 56.25$, and any transaction cost above ₹56.25 kills the bargain outright.',
              ],
              answer: 'Payment range ₹56.25 to ₹112.5; joint surplus ₹56.25; the bargain bears transaction costs up to ₹56.25.',
            },
            {
              q: 'Suppose the ₹15 corrective tax is collected from buyers instead of sellers. Find the new quantity, the buyer and seller prices and the revenue, and compare with the seller-collected case.',
              solution: [
                'With the tax on buyers, the seller\'s price is the demand price minus the tax: $P_{s} = 90 - Q - 15 = 75 - Q$.',
                'Equate to supply: $75 - Q = 10 + Q$, so $Q = 32.5$.',
                'Now, $P_{s} = 42.5$ and $P_{b} = P_{s} + 15 = 57.5$.',
                'Hence revenue is $15 \\times 32.5 = 487.5$ — quantity, both prices and revenue match the seller-collected case: statutory incidence is irrelevant.',
              ],
              answer: 'Q = 32.5, buyer ₹57.5, seller ₹42.5, revenue ₹487.5 — the outcome is unchanged.',
            },
            {
              q: 'Flip the damage curve in Case B. Demand stays $P = 90 - Q$; marginal cost is $10 + Q$ or $30 + Q$, each with probability $\\frac{1}{2}$; marginal damage is flat at ₹42. (a) Find each state\'s efficient quantity. (b) Show that a tax of ₹42 delivers both. (c) Find the best single cap and its expected welfare. (d) Which instrument wins?',
              solution: [
                'Cheap state: $90 - Q = 10 + Q + 42$ gives $Q = 19$; dear state: $90 - Q = 30 + Q + 42$ gives $Q = 9$.',
                'Under a tax $t$, firms set $90 - Q = MC + t$, so $Q = \\frac{80 - t}{2}$ or $\\frac{60 - t}{2}$; at $t = 42$ these are exactly 19 and 9.',
                'Take a single cap $\\hat{Q}$: state surpluses are $W_{L} = 38Q - Q^{2}$ and $W_{H} = 18Q - Q^{2}$, so expected welfare is $28\\hat{Q} - \\hat{Q}^{2}$, maximised at $\\hat{Q} = 14$.',
                'Check the cap: $W_{L}(14) = 336$ and $W_{H}(14) = 56$, an expected ₹196, while the tax earns $\\frac{1}{2}(361 + 81) = 221$.',
                'Hence the tax wins by ₹25: with flat damage the price is the margin that must be right, and quantity can be left to find itself.',
              ],
              answer: 'Efficient 19 and 9; the ₹42 tax delivers both; best cap 14 with expected welfare ₹196; the tax wins ₹221 to ₹196.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Two plants must cut 24 units of effluent in total. Marginal abatement costs are $MC_{A} = 2q_{A}$ and $MC_{B} = 6q_{B}$ in ₹ per unit. (a) Cost the uniform standard $q_{A} = q_{B} = 12$. (b) Find the cost-effective split. (c) Find the per-unit tax that implements it. (d) How much does the uniform standard waste?',
              solution: [
                'Uniform: each plant\'s cost is the triangle under its own marginal cost curve, $\\frac{1}{2} \\times 24 \\times 12 = 144$ for A and $\\frac{1}{2} \\times 72 \\times 12 = 432$ for B: ₹576 in all.',
                'Split the work: equalise marginal costs, $2q_{A} = 6q_{B}$ with $q_{A} + q_{B} = 24$, giving $q_{A} = 18$, $q_{B} = 6$ and a common marginal cost of ₹36.',
                'Check the cost: $\\frac{1}{2} \\times 36 \\times 18 = 324$ for A and $\\frac{1}{2} \\times 36 \\times 6 = 108$ for B: ₹432 in all.',
                'Now, a tax of ₹36 makes each plant abate until its marginal cost equals 36: A stops at 18, B at 6 — exactly the cost-effective split.',
                'Hence the uniform standard wastes $576 - 432 = 144$: the deadweight of a clumsy instrument.',
              ],
              answer: 'Uniform ₹576; effective split 18 and 6 costing ₹432; the ₹36 tax implements it; ₹144 wasted.',
              figures: [
                {
                  caption: 'The ₹36 tax meets Firm A at 18 units and Firm B at 6, equalising marginal costs; the red gap at the uniform 12-each standard is ₹48 of unequal marginal cost that wastes ₹144.',
                  svg: '<svg viewBox="0 0 380 250" role="img" aria-label="Equalising marginal abatement costs with a tax"><line x1="60" y1="30" x2="60" y2="200" stroke="#1e293b" stroke-width="1.5"/><line x1="60" y1="200" x2="320" y2="200" stroke="#1e293b" stroke-width="1.5"/><text x="190" y="222" text-anchor="middle" font-size="10.5" fill="#1e293b">abatement q (units)</text><text x="66" y="42" font-size="10.5" fill="#1e293b">₹ per unit</text><line x1="60" y1="200" x2="312" y2="94.4" stroke="#64748b" stroke-width="2"/><line x1="60" y1="200" x2="191" y2="35" stroke="#dc2626" stroke-width="2"/><line x1="60" y1="120.8" x2="312" y2="120.8" stroke="#7c3aed" stroke-width="1.8"/><text x="76" y="114" font-size="10.5" font-weight="600" fill="#7c3aed">tax = ₹36</text><line x1="123" y1="200" x2="123" y2="120.8" stroke="#d97706" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="249" y1="200" x2="249" y2="120.8" stroke="#d97706" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="186" y1="41.6" x2="186" y2="147.2" stroke="#dc2626" stroke-width="1" stroke-dasharray="2 3"/><circle cx="186" cy="147.2" r="3" fill="#dc2626"/><circle cx="186" cy="41.6" r="3" fill="#dc2626"/><text x="256" y="140" font-size="10.5" fill="#64748b">Firm A: MC = 2q</text><text x="196" y="48" font-size="10.5" fill="#dc2626">Firm B: MC = 6q</text><line x1="123" y1="200" x2="123" y2="205" stroke="#1e293b" stroke-width="1"/><text x="123" y="217" text-anchor="middle" font-size="10.5" fill="#1e293b">6</text><line x1="186" y1="200" x2="186" y2="205" stroke="#1e293b" stroke-width="1"/><text x="186" y="217" text-anchor="middle" font-size="10.5" fill="#1e293b">12</text><line x1="249" y1="200" x2="249" y2="205" stroke="#1e293b" stroke-width="1"/><text x="249" y="217" text-anchor="middle" font-size="10.5" fill="#1e293b">18</text></svg>',
                },
              ],
            },
            {
              q: 'Rides are demanded at $P = 160 - Q$ with marginal cost ₹60 and free entry. A board caps licences at 60. Find the price, the licence rent and the deadweight loss; then suppose incumbents spend the whole rent each period defending the cap, and total the social cost of the licensing remedy.',
              solution: [
                'With the cap, quantity is 60 and price is $160 - 60 = 100$.',
                'Take the rent: $100 - 60 = 40$ per ride, so $40 \\times 60 = 2{,}400$ per period.',
                'Take the deadweight loss: $\\frac{1}{2} \\times 40 \\times 40 = 800$ per period.',
                'Now, rent spent on lobbying is a pure social cost — resources burned keeping the cap, not producing rides.',
                'Hence the remedy\'s total bill is $2{,}400 + 800 = 3{,}200$ per period, set against the quality failure it was meant to treat.',
              ],
              answer: 'Price ₹100; rent ₹2,400; deadweight loss ₹800; total social cost ₹3,200 per period.',
            },
            {
              q: 'Good cars break down within a year with probability 0.10, lemons with probability 0.60; a repair costs ₹20,000. A one-year warranty is offered at a premium of ₹2,500. (a) Compute the expected payout on each type. (b) Compute the lemon\'s loss from selling with the warranty. (c) Why does the remedy raise the price of every honest car?',
              solution: [
                'Expected payouts: good $0.10 \\times 20{,}000 = 2{,}000$; lemon $0.60 \\times 20{,}000 = 12{,}000$.',
                'Take the lemon\'s mimicry: it collects the ₹2,500 premium and expects to pay ₹12,000, a loss of $12{,}000 - 2{,}500 = 9{,}500$.',
                'So only the good type can profitably post the bond, and the warranty separates the types.',
                'Hence every honest seller pays ₹2,500 to be believed: the bond\'s price is passed into the price of every good car — that is the remedy\'s own cost.',
              ],
              answer: 'Payouts ₹2,000 and ₹12,000; the lemon\'s mimicking loss ₹9,500; honest sellers pay ₹2,500 for credibility.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson5: Lesson = {
  id: 'micro-ask-the-experts-congesting-pricing',
  number: '10.5',
  title: 'ASK THE EXPERTS: Congesting Pricing',
  concepts: [
    'congestion externality',
    'marginal external delay',
    'marginal social cost of a trip',
    'value of travel time',
    'congestion charge',
    'optimal flow',
    'odd-even rationing',
    'revenue recycling',
  ],
  objectives: [
    'Compute the marginal external delay and the marginal social cost of a trip from a time-flow schedule',
    'Convert delays into rupees using an assumed value of travel time',
    'Locate the optimal flow where marginal benefit equals marginal social cost, and the toll that supports it',
    'Argue the pricing-versus-rationing question with the chapter tools named',
  ],
  prerequisites: ['micro-externalities-priced', 'micro-the-remedy-register'],
  blocks: [
    {
      kind: 'para',
      text: 'A choked arterial at six in the evening is the most ordinary market failure on earth. Every driver in the jam makes the same error: each weighs the cost of the trip **to himself** — his own time and fuel — and never the delay his car adds to everybody else. Congestion is the everyday externality. Lesson 10.1 priced externalities; Lesson 10.4 filed the remedies in a register. This feature lesson hands both to a live question: should a city charge for the right to drive on a crowded road at a crowded hour?',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'What This Feature Lesson Is',
      text: 'The chapter\'s settled arithmetic is separated from its contested politics. First the arithmetic of the externality and its toll; then the experts — the consensus, the named schemes, the objections at full strength; then the Indian register, one paragraph each. Compute the first act; argue the last two. The number must be right; the argument must name its tools — marginal external cost, MB = MSC, screening by value, revenue recycling.',
    },
    { kind: 'heading', text: 'Congestion as an Externality, Made Precise' },
    {
      kind: 'para',
      text: 'A driver deciding to join a crowded road compares the benefit of the trip with its **private cost** — the time it will take him. Once joined, his car slows every other car a little, and the little is multiplied by thousands. The **marginal social cost** of his trip is his own time **plus** those slivers of delay; no market charges him for them, because nobody owns the speed of a public road. That gap is Lesson 10.1\'s externality in its most familiar clothes.',
    },
    {
      kind: 'para',
      text: 'Fix a road with clean, assumed numbers, every one disputable and none hidden. An arterial carries 2,000 cars an hour at **free flow**: a trip takes 20 minutes, and one more car changes nobody\'s time. Beyond that the road thickens — at 3,000 cars an hour the same trip takes 35 minutes, rising steadily in between. Assume also a **value of travel time** of ₹60 an hour, so one minute costs ₹1. For example, at three flows:',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Congestion externality',
      text: 'A trip is said to impose a **congestion externality** if, at the prevailing flow, adding it raises the journey time of every other trip on the road. Thus the marginal social cost of a trip exceeds its private cost, $MSC = t + d_{\\text{ext}}$, where $t$ is the trip\'s own time and $d_{\\text{ext}}$ is the delay imposed on others.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'at 2,000 cars an hour each trip takes 20 minutes and the externality is zero — free flow;',
        'at 2,500 cars an hour each trip takes 27.5 minutes, and one more car adds 0.9 seconds to every trip on the road;',
        'at 3,000 cars an hour each trip takes 35 minutes, and every driver on it suffers 15 minutes of pure congestion.',
      ],
    },
    {
      kind: 'equation',
      latex: 't(Q) = 20 + 0.015\\,(Q - 2000)\\ \\text{minutes}, \\qquad 2000 \\le Q \\le 3000',
      note: 'The assumed time one trip takes at flow Q; the slope, 0.015 minutes per car, is the delay one extra car adds to every trip already on the road.',
    },
    {
      kind: 'derivation',
      title: 'The Delay One More Car Imposes',
      statement: 'Derive, from total car-minutes, the external delay one extra trip imposes on everyone else at flow 2,500.',
      steps: [
        {
          label: 'Count the road\'s time bill',
          formula: 'T(Q) = Q \\times t(Q)',
          explanation: 'every car takes t(Q) minutes, so the flow\'s time bill is trips times time.',
        },
        {
          label: 'Evaluate at two flows',
          formula: 'T(2000) = 40000, \\quad T(3000) = 105000\\ \\text{car-minutes}',
          explanation: 'at free flow, 2,000 × 20; thickened, 3,000 × 35.',
        },
        {
          label: 'Divide by the extra trips',
          formula: '\\frac{105000 - 40000}{1000} = 65\\ \\text{minutes}',
          explanation: 'each extra trip costs the road 65 minutes of total time — its marginal social time, averaged over the range.',
        },
        {
          label: 'Subtract the driver\'s own share',
          formula: '65 - 27.5 = 37.5\\ \\text{minutes}',
          explanation: 'the extra drivers bear about the average time, 27.5 minutes; the other 37.5 of every extra trip falls on other people.',
        },
      ],
      result: 'One extra trip at flow $2,500$ imposes $37.5$ minutes on others: the thousand extra trips together impose $37,500$ car-minutes, or $625$ car-hours.',
    },
    {
      kind: 'example',
      title: 'How much delay do 1,000 extra cars impose?',
      steps: [
        'Setup: the arterial runs at 2,000 cars an hour at 20 minutes a trip; at 3,000 cars it takes 35 minutes. Value of time ₹60 an hour, assumed.',
        'Total time: 2,000 × 20 = 40,000 car-minutes at free flow; 3,000 × 35 = 105,000 thickened.',
        'Extra bill for 1,000 extra trips: 105,000 − 40,000 = 65,000 car-minutes.',
        'Own share of the extra drivers: about 1,000 × 27.5 = 27,500 car-minutes; imposed on everyone else: 65,000 − 27,500 = 37,500 car-minutes, or 625 car-hours.',
        'Per extra trip: 37.5 minutes, which at ₹1 a minute is ₹37.50.',
        'Hence the marginal trip at flow 2,500 costs others ₹37.50 — more than the 27.5 minutes its driver bears himself.',
      ],
      answer: 'External cost of a marginal trip at flow 2,500 = 37.5 minutes = ₹37.50 at the assumed ₹60 an hour.',
    },
    {
      kind: 'para',
      text: 'That number is the whole argument. At flow 2,500 the trip costs its driver 27.5 minutes but adds 37.5 to other people\'s days: **he imposes more delay than he bears**. Nobody invoices him for the 37.5, so he treats it as free, joins, and the road overfills. The marginal route gives the same answer: 2,500 cars on the road times the slope, 0.015 minutes per car, is again 37.5 minutes — the one tool to carry into an examination.',
    },
    {
      kind: 'formula',
      name: 'Marginal external delay',
      latex: 'd_{\\text{ext}} = Q \\times \\frac{\\Delta t}{\\Delta Q}',
      note: 'The flow on the road times the extra minutes one more car adds to every trip; multiply by the value of travel time for rupees.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Average Is Not the Margin',
      text: 'At 3,000 cars an hour the average driver suffers 35 − 20 = 15 minutes of congestion, and it is tempting to price that. Wrong margin: the 3,001st car imposes 3,000 × 0.015 = 45 minutes on others. A remedy must price the marginal trip, never the average one.',
    },
    { kind: 'heading', text: 'Setting the Toll: The Optimal-Flow Arithmetic' },
    {
      kind: 'para',
      text: 'The register\'s priced remedy for an externality is a corrective charge: set the toll equal to the **marginal external cost**. The subtlety is the reference flow — the toll must be evaluated at the flow you want, not the flow you have. Finding that flow needs demand, so assume one: marginal benefit falls linearly from ₹95 at 2,000 cars an hour to ₹35 at 3,000, ₹6 per hundred cars.',
    },
    {
      kind: 'para',
      text: 'The table and the figure below assemble the whole machine: private cost is journey time at ₹1 a minute, external delay is flow times slope, marginal social cost adds the two, and marginal benefit is the assumed demand.',
    },
    {
      kind: 'table',
      caption: 'The assumed congestion schedule: private cost, external delay and marginal social cost at three flows, against the marginal benefit of trips.',
      head: ['Flow (cars/hour)', 'Journey time (min)', 'Private cost (₹)', 'External delay (min)', 'Marginal social cost (₹)', 'Marginal benefit (₹)'],
      rows: [
        ['2,000', '20', '20', '30', '50', '95'],
        ['2,500', '27.5', '27.50', '37.5', '65', '65'],
        ['3,000', '35', '35', '45', '80', '35'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The congestion-cost figure. Bars show the private cost of a trip — journey time at the assumed ₹60 an hour — at three flows. The red line adds marginal social cost; the dashed teal line is demand. With no toll the road settles at 3,000, where demand meets the bars; the optimum is 2,500, where demand meets social cost, held by the ₹37.50 toll marked as the gap.',
      svg: '<svg viewBox="0 0 800 450" width="100%" role="img" aria-label="Bar chart at three traffic flows: private cost bars rising from 20 to 35 rupees, a red marginal social cost line rising from 50 to 80 rupees, and a dashed teal demand line falling from 95 to 35 rupees. The optimum at 2,500 cars per hour is marked where demand meets social cost, with a 37.50 rupee toll gap."><text x="26" y="200" text-anchor="middle" transform="rotate(-90 26 200)" font-size="12" fill="#1e293b">cost per trip (₹)</text><line x1="90" y1="40" x2="90" y2="360" stroke="#1e293b" stroke-width="2"/><line x1="90" y1="360" x2="760" y2="360" stroke="#1e293b" stroke-width="2"/><line x1="85" y1="280" x2="90" y2="280" stroke="#1e293b" stroke-width="1.5"/><line x1="85" y1="200" x2="90" y2="200" stroke="#1e293b" stroke-width="1.5"/><line x1="85" y1="120" x2="90" y2="120" stroke="#1e293b" stroke-width="1.5"/><line x1="85" y1="40" x2="90" y2="40" stroke="#1e293b" stroke-width="1.5"/><text x="80" y="364" text-anchor="end" font-size="11" fill="#1e293b">0</text><text x="80" y="284" text-anchor="end" font-size="11" fill="#1e293b">25</text><text x="80" y="204" text-anchor="end" font-size="11" fill="#1e293b">50</text><text x="80" y="124" text-anchor="end" font-size="11" fill="#1e293b">75</text><text x="80" y="44" text-anchor="end" font-size="11" fill="#1e293b">100</text><text x="80" y="156" text-anchor="end" font-size="11" fill="#7c3aed" font-weight="bold">₹65</text><text x="80" y="252" text-anchor="end" font-size="11" fill="#334155" font-weight="bold">₹35</text><line x1="90" y1="152" x2="430" y2="152" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="3 5"/><line x1="90" y1="248" x2="596" y2="248" stroke="#334155" stroke-width="1.5" stroke-dasharray="3 5"/><rect x="180" y="296" width="80" height="64" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/><rect x="390" y="272" width="80" height="88" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/><rect x="600" y="248" width="80" height="112" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/><text x="220" y="322" text-anchor="middle" font-size="11" fill="#1e293b">20 min</text><text x="220" y="340" text-anchor="middle" font-size="11" fill="#1e293b">₹20</text><text x="430" y="322" text-anchor="middle" font-size="11" fill="#1e293b">27.5 min</text><text x="430" y="340" text-anchor="middle" font-size="11" fill="#1e293b">₹27.50</text><text x="640" y="322" text-anchor="middle" font-size="11" fill="#1e293b">35 min</text><text x="640" y="340" text-anchor="middle" font-size="11" fill="#1e293b">₹35</text><text x="220" y="288" text-anchor="middle" font-size="11" fill="#1e293b" font-weight="bold">private cost</text><line x1="430" y1="152" x2="430" y2="272" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6 5"/><polyline points="220,200 430,152 640,104" fill="none" stroke="#dc2626" stroke-width="2.5"/><circle cx="220" cy="200" r="4" fill="#dc2626"/><circle cx="640" cy="104" r="4" fill="#dc2626"/><circle cx="430" cy="152" r="5.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5"/><text x="206" y="196" text-anchor="end" font-size="11" fill="#dc2626" font-weight="bold">marginal</text><text x="206" y="210" text-anchor="end" font-size="11" fill="#dc2626" font-weight="bold">social cost</text><text x="232" y="216" font-size="11" fill="#dc2626">₹50</text><text x="640" y="122" text-anchor="middle" font-size="11" fill="#dc2626">₹80</text><polyline points="220,56 430,152 640,248" fill="none" stroke="#334155" stroke-width="2.5" stroke-dasharray="9 6"/><circle cx="220" cy="56" r="4" fill="#334155"/><circle cx="640" cy="248" r="4" fill="#334155"/><text x="208" y="72" text-anchor="end" font-size="11" fill="#334155" font-weight="bold">marginal benefit</text><text x="208" y="86" text-anchor="end" font-size="11" fill="#334155" font-weight="bold">(demand)</text><text x="650" y="236" font-size="11" fill="#334155">no toll</text><text x="430" y="36" text-anchor="middle" font-size="11.5" fill="#7c3aed" font-weight="bold">optimum: MB = MSC = ₹65</text><text x="440" y="222" font-size="11" fill="#7c3aed" font-weight="bold">toll = ₹37.50</text><text x="752" y="36" text-anchor="end" font-size="11" fill="#64748b">value of time ₹60/h assumed (₹1/min)</text><line x1="220" y1="360" x2="220" y2="366" stroke="#1e293b" stroke-width="1.5"/><line x1="430" y1="360" x2="430" y2="366" stroke="#1e293b" stroke-width="1.5"/><line x1="640" y1="360" x2="640" y2="366" stroke="#1e293b" stroke-width="1.5"/><text x="220" y="381" text-anchor="middle" font-size="11" fill="#1e293b">2,000</text><text x="430" y="381" text-anchor="middle" font-size="11" fill="#1e293b">2,500</text><text x="640" y="381" text-anchor="middle" font-size="11" fill="#1e293b">3,000</text><text x="430" y="397" text-anchor="middle" font-size="10.5" fill="#7c3aed">(optimum)</text><text x="640" y="397" text-anchor="middle" font-size="10.5" fill="#334155">(no-toll flow)</text><text x="425" y="417" text-anchor="middle" font-size="11.5" fill="#1e293b">flow (cars per hour)</text></svg>',
    },
    {
      kind: 'para',
      text: 'Read the figure in two moves. With no toll, drivers enter while a trip is worth more to them than it costs them, so flow stops where demand meets the bars: 3,000 cars at ₹35. Every trip between 2,500 and 3,000 is worth more to its maker than the ₹27.50 it costs him — but costs society up to ₹80. The efficient flow is where demand meets social cost: 2,500 cars at ₹65, and the toll that holds the road there is the gap, 65 − 27.50 = **₹37.50** — exactly the marginal external cost.',
    },
    {
      kind: 'derivation',
      title: 'Locating the Optimal Flow and the Toll',
      statement: 'With the assumed linear schedules, find the flow at which marginal benefit equals marginal social cost, and the toll that supports it.',
      steps: [
        {
          label: 'State demand',
          formula: 'MB(Q) = 95 - 0.06\\,(Q - 2000)',
          explanation: 'the assumed marginal benefit of a trip, in rupees, falling ₹6 per hundred cars.',
        },
        {
          label: 'State private cost',
          formula: 't(Q) = 20 + 0.015\\,(Q - 2000)',
          explanation: 'minutes per trip; at ₹1 a minute this is also the private cost in rupees.',
        },
        {
          label: 'Build the social cost',
          formula: 'MSC(Q) = t(Q) + Q \\times 0.015 = 50 + 0.03\\,(Q - 2000)',
          explanation: 'private time plus the delay the marginal trip imposes — flow times slope.',
        },
        {
          label: 'Set benefit equal to social cost',
          formula: '95 - 0.06x = 50 + 0.03x \\;\\Rightarrow\\; x = 500',
          explanation: 'the efficient flow is 500 cars above free flow, that is 2,500 an hour.',
        },
        {
          label: 'Read off the toll',
          formula: '\\tau = MSC - t = 65 - 27.5 = 37.5',
          explanation: 'the charge must close exactly the private-social gap at the optimum.',
        },
      ],
      result: 'The optimal flow is $2,500$ cars an hour, held by a toll of $\\tau = 37.5$ rupees — the marginal external cost at that flow. The toll makes the effective price of entry $27.5 + 37.5 = 65$ rupees, equal to marginal benefit, so entry stops precisely at the optimum.',
    },
    {
      kind: 'formula',
      name: 'Marginal social cost of a trip',
      latex: 'MSC = t + Q \\times \\frac{\\Delta t}{\\Delta Q}',
      note: 'Private time plus the delay imposed on every trip already on the road; convert with the value of travel time.',
    },
    {
      kind: 'formula',
      name: 'The optimal congestion charge',
      latex: '\\tau^{*} = MSC(Q^{*}) - t(Q^{*}) = VOT \\times Q^{*} \\times \\frac{\\Delta t}{\\Delta Q}',
      note: 'Set where MB = MSC; the toll equals the marginal external cost at the optimal flow, not the current one.',
    },
    {
      kind: 'example',
      title: 'The same three moves on a flyover',
      steps: [
        'Setup: a flyover runs free flow to 1,000 cars an hour at 10 minutes a trip; at 2,000 cars it takes 20 minutes. Value of time ₹90 an hour, assumed. Find the external cost of a marginal trip at flow 1,500.',
        'Slope: (20 − 10) ÷ (2,000 − 1,000) = 0.01 minutes per car.',
        'External delay at 1,500: 1,500 × 0.01 = 15 minutes; private time: 10 + 0.01 × 500 = 15 minutes.',
        'Convert at ₹1.50 a minute: external ₹22.50, private ₹22.50, social ₹45.',
        'Hence at this flow the marginal trip costs others exactly what it costs its own driver.',
      ],
      answer: 'External cost ₹22.50; private cost ₹22.50; marginal social cost ₹45 a trip.',
    },
    {
      kind: 'example',
      title: 'What the unpriced road wastes each hour',
      steps: [
        'Setup: with no toll, entry stops where marginal benefit equals private cost — at 3,000 cars an hour, both ₹35.',
        'The optimum is 2,500; every trip between 2,500 and 3,000 costs society more than it is worth.',
        'The gap is zero at 2,500 and widens to MSC − MB = 80 − 35 = ₹45 at 3,000.',
        'Waste is the triangle between the curves: ½ × 500 × 45 = ₹11,250 an hour.',
        'Hence leaving the externality unpriced destroys ₹11,250 of value every hour on this one road.',
      ],
      answer: '₹11,250 an hour of deadweight loss — the price of not pricing.',
    },
    {
      kind: 'para',
      text: 'One caution before the politics: a congestion charge is not a revenue tax. Its job is to make the 2,501st car confront the 37.5 minutes it imposes; the money it happens to raise — ₹37.50 × 2,500 = ₹93,750 an hour on this road — is a by-product. Hold that number; it returns in the fairness argument.',
    },
    { kind: 'heading', text: 'Where the Experts Stand' },
    {
      kind: 'para',
      text: 'Ask a room of transport economists about urban congestion and a large share will reply that the analysis is settled: price the road. The case is this chapter\'s arithmetic — an unpriced ₹37.50 harm on every marginal trip is a standing invitation to overuse, and the register holds a priced remedy. A real consensus, but of economists, not of citizens.',
    },
    {
      kind: 'para',
      text: 'Two cities put the consensus in the register\'s strongest box — operating, not piloted. **Singapore** has priced its busiest streets since 1975: paper licences to enter a central zone at first, replaced in 1998 by electronic charges deducted at a gantry, varying by road and hour. **London** has charged a daily fee to drive into the central zone on weekday daytimes since 2003, enforced by camera. Both report thinner traffic where they charge; the claim recorded here is only the qualitative one — the instrument runs, at scale, in real cities.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Vickrey, Prophet of the Priced Road',
      text: 'William Vickrey argued from the 1950s that peak fares on the New York subway and tolls on crowded roads should rise and fall with congestion, decades before any large city dared try either. He shared the 1996 Nobel memorial prize; much of his life\'s work was exactly this lesson\'s arithmetic.',
    },
    {
      kind: 'para',
      text: 'Against the consensus stand three serious objections, and a fair account lets each land at full strength:',
    },
    {
      kind: 'list',
      marker: 'disc',
      items: [
        '**Fairness** — a price screens by willingness to pay, and that tracks income: the rich pay ₹37.50 without noticing; the poor change their plans. Same trip, different burdens.',
        '**Privacy** — charging by vehicle means recording when and where every trip happened; the same data can serve planning or surveillance.',
        '**Alternatives first** — to price a road before a decent bus exists is to fine people for a choice they never had; the objection is about sequence, not principle.',
      ],
    },
    {
      kind: 'figure',
      caption: 'The pricing-versus-rationing map. The congestion charge and the odd-even rule compared on efficiency, fairness and practicality. The charge alone runs the MB = MSC test and raises revenue to recycle; the rule is cheaper, quicker and more equal-looking. No column wins every row.',
      svg: '<svg viewBox="0 0 800 430" width="100%" role="img" aria-label="Two-column comparison map of a congestion charge against an odd-even rationing rule, compared row by row on efficiency, fairness and practicality."><rect x="144" y="16" width="318" height="48" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><rect x="470" y="16" width="318" height="48" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/><text x="303" y="37" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Congestion charge</text><text x="303" y="55" text-anchor="middle" font-size="10.5" fill="#1e293b">price: each trip pays its external cost</text><text x="629" y="37" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Odd-even rule</text><text x="629" y="55" text-anchor="middle" font-size="10.5" fill="#1e293b">ration: half the cars barred by plate</text><text x="76" y="134" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Efficiency</text><text x="76" y="246" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Fairness</text><text x="76" y="358" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Practicality</text><rect x="144" y="78" width="318" height="104" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><rect x="470" y="78" width="318" height="104" rx="6" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/><text x="160" y="102" font-size="11" fill="#1e293b">Only trips worth less than the toll leave;</text><text x="160" y="119" font-size="11" fill="#1e293b">trips worth more than their cost stay. The</text><text x="160" y="136" font-size="11" fill="#1e293b">flow settles where MB = MSC, so the waste</text><text x="160" y="153" font-size="11" fill="#1e293b">triangle of the unpriced road disappears.</text><text x="486" y="102" font-size="11" fill="#1e293b">Half the cars are barred by plate, not by</text><text x="486" y="119" font-size="11" fill="#1e293b">value: a trip worth ₹100 is banned while a</text><text x="486" y="136" font-size="11" fill="#1e293b">trip worth ₹10 rides free on its day. No</text><text x="486" y="153" font-size="11" fill="#1e293b">MB = MSC test is ever applied.</text><rect x="144" y="190" width="318" height="104" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><rect x="470" y="190" width="318" height="104" rx="6" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/><text x="160" y="214" font-size="11" fill="#1e293b">A price screens by willingness to pay,</text><text x="160" y="231" font-size="11" fill="#1e293b">and that tracks income: the rich pay and</text><text x="160" y="248" font-size="11" fill="#1e293b">drive, the poor change plans. But revenue</text><text x="160" y="265" font-size="11" fill="#1e293b">can be recycled into buses as compensation.</text><text x="486" y="214" font-size="11" fill="#1e293b">Formally equal — everyone sits out a day.</text><text x="486" y="231" font-size="11" fill="#1e293b">But unequal in value lost; households with</text><text x="486" y="248" font-size="11" fill="#1e293b">cash buy a second car, the other plate —</text><text x="486" y="265" font-size="11" fill="#1e293b">the rule drifts regressive too.</text><rect x="144" y="302" width="318" height="104" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><rect x="470" y="302" width="318" height="104" rx="6" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/><text x="160" y="326" font-size="11" fill="#1e293b">Needs tags or cameras, enforcement and</text><text x="160" y="343" font-size="11" fill="#1e293b">privacy safeguards; charges can vary by</text><text x="160" y="360" font-size="11" fill="#1e293b">hour and work all week. Singapore and</text><text x="160" y="377" font-size="11" fill="#1e293b">London operate such schemes today.</text><text x="486" y="326" font-size="11" fill="#1e293b">Cheap, visible, announced overnight. But</text><text x="486" y="343" font-size="11" fill="#1e293b">off-peak road sits half idle, exemptions</text><text x="486" y="360" font-size="11" fill="#1e293b">multiply, and plate-swapping blunts it as</text><text x="486" y="377" font-size="11" fill="#1e293b">the second-hand car market adjusts.</text><text x="400" y="424" text-anchor="middle" font-size="11" fill="#1e293b">Both thin the peak; only the charge asks which trips are worth least.</text></svg>',
    },
    {
      kind: 'para',
      text: 'The map puts the two instruments side by side. The charge wins efficiency by construction — it is the only instrument that even asks the MB = MSC question. The rule wins practicality: cheap, visible, announceable overnight. Neither sweeps fairness: the charge is regressive at first incidence but can compensate with its revenue; the rule looks equal and is unequal in value lost. Instruments trade properties — the argument is about which properties weigh more.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The Two Exam-Style Shapes',
      text: 'Compute: given a time-flow schedule and a value of time, produce the marginal external delay, the marginal social cost and the toll at a stated flow. Argue: pricing versus rationing with the tools named — marginal external cost, MB = MSC, screening by value, revenue recycling. Name the tools; the marks sit in the names.',
    },
    { kind: 'heading', text: 'The Indian Register' },
    {
      kind: 'para',
      text: 'India\'s metro cities run this argument weekly, usually in slogans rather than arithmetic. Toll plazas on urban expressways are resented as paying twice for what taxes built. Parking fees — a price on the road\'s other scarce input, the kerb — have moved from token to deterrent in some centres, and been fought at every step. In this chapter\'s language, none of these debates is about whether to ration the road; the road will be rationed by queue, by plate or by price. The debate is about which ration, and who is screened out.',
    },
    {
      kind: 'para',
      text: 'Metro fare policy is a congestion question wearing a uniform. A fare held far below the cost of the peak-hour seat fills peak trains to the doors, and a crowded platform is the same externality indoors: each extra boarding slows every other passenger. Fare revisions get argued in the vocabulary of affordability, almost never of flow — yet a peak-hour surcharge is this lesson\'s toll at a turnstile, and a flat cheap peak fare is the odd-even logic applied to trains: rationing by crush instead of by price.',
    },
    {
      kind: 'para',
      text: 'The odd-even experiments are the register\'s textbook case. Delhi first barred private cars by the last digit of their plates in January 2016 and revived the idea since, with exemptions that grew each round. The register files it under rationing, not pricing: quantity is cut by plate, never by value — no trip is asked what it is worth, so the urgent errand is grounded on its day while the casual one rides free. Nothing is collected, so nothing can be recycled into buses; the standard evasion, a second car with the other plate, is the response a price would not reward. The city reported thinner peak traffic on trial days; how much, and whether the air noticed, stayed contested — recorded here only qualitatively.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Any Queue Is a Price Left at Zero',
      text: 'A jammed road, a packed metro coach, the outpatient line at a government hospital: every queue is a scarce good whose price has been left at zero, so access is rationed by waiting. Not every queue should be priced. Every queue can be measured — this chapter\'s arithmetic measures all of them.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Congestion externality', def: 'The delay an extra vehicle imposes on every other trip on the road; unpriced because no market sells road speed.' },
        { term: 'Free flow', def: 'The range of flow in which one more vehicle slows nobody; the externality is zero.' },
        { term: 'Marginal external delay', def: 'The extra journey time a marginal trip imposes on all other road users: flow times the slope of the time-flow curve.' },
        { term: 'Marginal social cost of a trip', def: 'Private journey time plus the marginal external delay, at the prevailing flow.' },
        { term: 'Value of travel time', def: 'The assumed rupee value of one hour spent travelling; every rupee figure in this lesson rests on it.' },
        { term: 'Congestion charge', def: 'A toll equal to the marginal external cost at the target flow, so each driver confronts the social cost.' },
        { term: 'Optimal flow', def: 'The flow at which marginal benefit equals marginal social cost — what a correctly set charge delivers.' },
        { term: 'Odd-even rationing', def: 'A quantity restriction barring vehicles by licence plate on alternate days, instead of pricing each trip.' },
        { term: 'Car-hour', def: 'One vehicle delayed one hour; 37,500 car-minutes is 625 car-hours.' },
        { term: 'Revenue recycling', def: 'Spending toll receipts on substitutes such as buses, so the priced-out traveller is compensated.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'A road runs free flow to 2,000 cars an hour at 20 minutes a trip; from 2,000 to 3,000 the time rises to 35 minutes. At flow 2,500, the marginal external delay of one extra trip is:',
          options: ['15 minutes', '7.5 minutes', '37.5 minutes', '35 minutes'],
          answer: 2,
          explain: 'The slope is 15 minutes per 1,000 cars, that is 0.015 minutes per car, imposed on the 2,500 cars already there: 2,500 × 0.015 = 37.5 minutes. 15 minutes is the average congestion per car at 3,000, the wrong margin; 7.5 minutes is the extra time the marginal driver himself bears over free flow; 35 minutes is the whole trip time, a private cost.',
        },
        {
          q: 'With the value of time assumed at ₹60 an hour, the external cost of that marginal trip is:',
          options: ['₹27.50', '₹37.50', '₹65', '₹625'],
          answer: 1,
          explain: '₹60 an hour is ₹1 a minute, so 37.5 minutes of imposed delay is ₹37.50. ₹27.50 is the private cost of the trip; ₹65 is the full marginal social cost; ₹625 is the car-hours a whole block of 1,000 extra trips imposes, not one trip.',
        },
        {
          q: 'The optimal congestion charge is the toll that:',
          options: [
            'equals the marginal external cost at the optimal flow, where MB = MSC',
            'maximises the revenue the city collects from drivers',
            'equals the average external delay across all drivers',
            'pushes traffic all the way back to free flow',
          ],
          answer: 0,
          explain: 'The charge closes the private-social gap at the flow where MB = MSC; anything else leaves waste behind. A revenue-maximising toll would restrict entry beyond the optimum, as a monopolist would; the average delay is the wrong margin; and free flow is too strict — trips between 2,000 and 2,500 are worth more than they cost society.',
        },
        {
          q: 'A congestion charge and an odd-even rule both thin peak traffic. The efficiency case against odd-even is that it:',
          options: [
            'reduces peak traffic by too little',
            'restricts trips by licence plate rather than by value, barring an urgent trip while admitting a casual one',
            'raises no revenue for the city',
            'applies only on some days of the week',
          ],
          answer: 1,
          explain: 'The MB = MSC test asks which trips should leave the road — the ones worth least. Odd-even never asks: it bans by plate, so a high-value trip is grounded while a low-value one rides free on its day. Raising no revenue and resting on alternate days are secondary; even a daily, revenue-raising version would still fail the value test.',
        },
        {
          q: 'The fairness objection says the rich pay the toll and drive on while the poor change plans. The strongest reply within this chapter\'s toolkit is to:',
          options: [
            'abolish the charge at peak hours',
            'set the toll at the average, not the marginal, external cost',
            'exempt private cars and charge only commercial vehicles',
            'recycle the toll revenue into buses and metros',
          ],
          answer: 3,
          explain: 'Recycling accepts the price — which is what restores MB = MSC — and repairs the distribution with the by-product revenue, funding the substitute the priced-out traveller switches to. Abolishing the charge restores the ₹11,250 an hour of waste; the average toll misprices the margin; exemptions dissolve the price for exactly the drivers who crowd the road.',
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
              q: 'A corridor runs free flow to 800 cars an hour at 12 minutes a trip; from 800 to 1,200 the time rises to 20 minutes. With the value of time at ₹60 an hour, find the marginal external delay and the marginal social cost of a trip at flow 1,000.',
              solution: [
                'Split the schedule: the slope is (20 − 12) ÷ (1,200 − 800) = 0.02 minutes per car.',
                'Take the external delay at 1,000 cars: 1,000 × 0.02 = 20 minutes imposed on others.',
                'Now the private time at 1,000: 12 + 0.02 × 200 = 16 minutes, so the social time is 16 + 20 = 36 minutes.',
                'Convert at ₹1 a minute: external ₹20, private ₹16, marginal social cost ₹36.',
                'Hence the marginal trip at 1,000 costs others ₹20 and society ₹36 in all.',
              ],
              answer: 'Marginal external delay 20 minutes (₹20); marginal social cost ₹36 a trip.',
            },
            {
              q: 'On the same corridor, marginal benefit is ₹52 at 800 cars an hour, ₹36 at 1,000 and ₹20 at 1,200. Find the no-toll flow, the optimal flow and the optimal charge, and check the charge.',
              solution: [
                'Tabulate private, external and social cost: at 800, 12 + 16 = 28; at 1,000, 16 + 20 = 36; at 1,200, 20 + 24 = 44 rupees.',
                'Check the no-toll flow: entry stops where marginal benefit equals private cost — at 1,200, both ₹20 — so 1,200 cars an hour.',
                'Now the optimum: marginal benefit equals marginal social cost at 1,000, where both are ₹36.',
                'So the charge is the gap at the optimum: 36 − 16 = ₹20.',
                'Check: with the ₹20 charge the effective cost at 1,000 is 16 + 20 = ₹36, exactly marginal benefit, so entry stops at the optimum.',
              ],
              answer: 'No-toll flow 1,200; optimal flow 1,000 cars an hour; optimal charge ₹20.',
              figures: [
                {
                  caption: 'The corridor of Exercise 2: demand crosses marginal social cost at 1,000 cars an hour, the optimal flow, held by a ₹20 charge.',
                  svg: '<svg viewBox="0 0 400 260" width="100%" role="img" aria-label="Mini chart for the corridor exercise: demand crosses marginal social cost at the optimal flow of 1,000 cars an hour."><text x="16" y="122" text-anchor="middle" transform="rotate(-90 16 122)" font-size="10.5" fill="#1e293b">cost per trip (₹)</text><line x1="50" y1="24" x2="50" y2="220" stroke="#1e293b" stroke-width="2"/><line x1="50" y1="220" x2="380" y2="220" stroke="#1e293b" stroke-width="2"/><line x1="46" y1="156" x2="50" y2="156" stroke="#1e293b" stroke-width="1.4"/><line x1="46" y1="92" x2="50" y2="92" stroke="#1e293b" stroke-width="1.4"/><line x1="46" y1="28" x2="50" y2="28" stroke="#1e293b" stroke-width="1.4"/><text x="42" y="224" text-anchor="end" font-size="10.5" fill="#1e293b">0</text><text x="42" y="160" text-anchor="end" font-size="10.5" fill="#1e293b">20</text><text x="42" y="96" text-anchor="end" font-size="10.5" fill="#1e293b">40</text><text x="42" y="32" text-anchor="end" font-size="10.5" fill="#1e293b">60</text><line x1="50" y1="105" x2="215" y2="105" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="3 4"/><polyline points="120,130 215,105 310,79" fill="none" stroke="#dc2626" stroke-width="2.2"/><polyline points="120,54 215,105 310,156" fill="none" stroke="#334155" stroke-width="2.2" stroke-dasharray="7 5"/><circle cx="120" cy="130" r="3.5" fill="#dc2626"/><circle cx="310" cy="79" r="3.5" fill="#dc2626"/><circle cx="120" cy="54" r="3.5" fill="#334155"/><circle cx="310" cy="156" r="3.5" fill="#334155"/><circle cx="215" cy="105" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4"/><text x="300" y="70" text-anchor="end" font-size="11" fill="#dc2626" font-weight="bold">MSC</text><text x="318" y="152" font-size="11" fill="#334155" font-weight="bold">MB</text><text x="215" y="40" text-anchor="middle" font-size="11" fill="#7c3aed" font-weight="bold">optimum: 1,000 cars an hour</text><text x="215" y="56" text-anchor="middle" font-size="11" fill="#7c3aed">MB = MSC = ₹36</text><line x1="120" y1="220" x2="120" y2="226" stroke="#1e293b" stroke-width="1.4"/><line x1="215" y1="220" x2="215" y2="226" stroke="#1e293b" stroke-width="1.4"/><line x1="310" y1="220" x2="310" y2="226" stroke="#1e293b" stroke-width="1.4"/><text x="120" y="240" text-anchor="middle" font-size="10.5" fill="#1e293b">800</text><text x="215" y="240" text-anchor="middle" font-size="10.5" fill="#1e293b">1,000</text><text x="310" y="240" text-anchor="middle" font-size="10.5" fill="#1e293b">1,200</text><text x="215" y="256" text-anchor="middle" font-size="10.5" fill="#1e293b">flow (cars an hour)</text></svg>',
                },
              ],
            },
            {
              q: 'For the same corridor, compute the deadweight loss, per hour, of leaving the road unpriced.',
              solution: [
                'Take the two flows: unpriced 1,200, optimal 1,000; the 200 trips in between cost society more than they are worth.',
                'Split the gap: zero at 1,000; at 1,200 it is marginal social cost minus marginal benefit, 44 − 20 = ₹24.',
                'So the waste is a triangle 200 trips wide and ₹24 tall: ½ × 200 × 24 = ₹2,400.',
                'Hence the unpriced corridor destroys ₹2,400 of value every hour.',
              ],
              answer: '₹2,400 an hour.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style: a city proposes an odd-even rule instead of a congestion charge for its choked central roads. Make the economist\'s case for the charge, then the strongest reply for the rule, naming every tool you use.',
              solution: [
                'Split the instruments by what they ask: the charge asks each trip its value; the rule asks each car its plate.',
                'Take the charge: set it at the marginal external cost at the optimal flow, so drivers face marginal social cost and a trip happens only when its marginal benefit covers it — MB = MSC, and the waste triangle disappears.',
                'Take the rule: it bars half the plates, so a ₹100 trip is grounded while a ₹10 trip rides free; no MB = MSC test runs, and nothing is collected to recycle into buses.',
                'So the case for the charge is efficiency plus revenue recycling; the reply for the rule is that it is cheap, immediate and formally equal, and that a city without a decent bus should build the alternative before pricing the road.',
                'Hence: the charge wins efficiency by construction, the rule wins practicality, and the argument turns on which property the city weighs more.',
              ],
              answer: 'Case for the charge: price the margin so MB = MSC, then recycle the revenue; reply for the rule: equal, cheap, immediate — but blind to the value of the trips it bans.',
            },
            {
              q: 'At the optimum of this lesson\'s road — 2,500 cars an hour and a ₹37.50 charge — a critic calls the charge a tax on the poor who must drive to work. Separate the price\'s job from the revenue\'s job, and show what the revenue could do.',
              solution: [
                'Take the price\'s job first: without it, 3,000 cars enter and ₹11,250 an hour is destroyed; the charge restores MB = MSC, so only trips worth their social cost are made.',
                'Now the revenue: ₹37.50 × 2,500 = ₹93,750 an hour — a by-product, but real money.',
                'Check the incidence: a price screens by willingness to pay, which tracks income, so the critic is right about the first-round burden.',
                'So recycle: ₹93,750 an hour can run extra peak buses, compensating the priced-out commuter with a better substitute rather than a fine.',
                'Hence the reply keeps the price and moves the argument to the use of the revenue.',
              ],
              answer: 'The price restores MB = MSC and raises ₹93,750 an hour; the complaint is answered by recycling the revenue, not by abolishing the price.',
            },
            {
              q: 'A metro line runs free flow to 20,000 passengers an hour at 18 minutes a trip; from 20,000 to 25,000 the time rises to 28 minutes. With the value of time at ₹60 an hour, find the marginal external cost of one more peak passenger at 22,500, and the surcharge that would price it.',
              solution: [
                'Split the schedule: the slope is (28 − 18) ÷ 5,000 = 0.002 minutes per passenger.',
                'Take the external delay at 22,500: 22,500 × 0.002 = 45 minutes imposed on other passengers.',
                'Now the private time: 18 + 0.002 × 2,500 = 23 minutes.',
                'Convert at ₹1 a minute: external ₹45, private ₹23, marginal social cost ₹68.',
                'Hence a peak surcharge of ₹45 would make the marginal passenger face the full social cost of boarding.',
              ],
              answer: 'Marginal external cost ₹45 a passenger; peak surcharge ₹45.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson6: Lesson = {
  id: 'micro-in-the-news-the-case-for-toll-roads',
  number: '10.6',
  title: 'IN THE NEWS: The Case for Toll Roads',
  concepts: [
    'user-pays principle',
    'capital-recovery toll',
    'congestion toll',
    'shadow toll',
    'annuity model',
    'traffic diversion',
    'double-taxation objection',
    'marginal cost of road use',
  ],
  objectives: [
    'Compute a capital-recovery toll as cost divided by expected lifetime trips, and a congestion toll as vehicles times delay times value of time',
    'Distinguish a user-finance charge from a corrective congestion price and say which test each answers to',
    'Describe the NHAI financing register — toll partnership, annuity and shadow toll — qualitatively',
    'State the equity, diversion and double-taxation objections at full strength and evaluate each with the chapter\'s tools',
  ],
  prerequisites: ['micro-ask-the-experts-congesting-pricing', 'micro-the-remedy-register'],
  blocks: [
    {
      kind: 'para',
      text: 'Every few months the same argument runs through the opinion pages. A new expressway opens — wide, divided, safe — and a booth at the ramp charges so much a trip, while the old highway beside it stays free and slow. Why must the new road charge for what the old one gives away?',
    },
    {
      kind: 'para',
      text: 'That debate is usually fought with adjectives. The five lessons behind you offer better: tools that turn shouting into arithmetic. A toll is a price, and this chapter has asked what prices do — allocate, exclude, repair an externality. Every number here is assumed; the method is the deliverable.',
    },
    {
      kind: 'heading',
      text: 'The Question Behind the Booth',
    },
    {
      kind: 'para',
      text: 'Strip the debate of its adjectives and three questions survive. They look alike in a headline, but the tools pull them apart — and the third decides the other two, because a toll can be two instruments in the same uniform.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'Who pays? Who hands money to the booth, and who pays in hours on the road beside it.',
        'Who gains? Whose journey quickens, whose land was taken, whose bonds are repaid.',
        'What is the toll for? Financing the road — concrete and upkeep — or pricing the congestion users impose on one another? Different jobs, different numbers.',
      ],
    },
    {
      kind: 'para',
      text: 'The third question is where the chapter earns its keep: externalities, public goods, congestion pricing and the remedy register all meet at the booth. The answer, stated up front: the case for toll roads is really **two** cases — pay-for-building and pay-for-congesting — and most public confusion runs them together.',
    },
    {
      kind: 'heading',
      text: 'The User-Pays Arithmetic',
    },
    {
      kind: 'para',
      text: 'The first case is the oldest and simplest: those who use a road should pay for it. A new expressway is lumpy, identifiable and excludable — build a fence and a booth and it is nearly a private good — so its cost can be spread over the trips it carries. The core of the argument is one division.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'User-Pays Principle',
      text: 'A charge is said to follow the user-pays principle if the beneficiaries of a facility bear its cost through the price of using it. Thus, for capital cost $C$ and lifetime trips $N$, the user-finance toll is $t = C/N$ — a financing instrument, not a corrective one.',
    },
    {
      kind: 'formula',
      name: 'The Capital-Recovery Toll',
      latex: 't = \\frac{C}{N}',
      note: 'C is the capital cost of the facility; N the trips expected over its life.',
    },
    {
      kind: 'derivation',
      title: 'The Capital-Recovery Division',
      statement: 'Take an assumed expressway: capital ₹6,000 crore, life 40 years, 60 million trips over that life. Derive the capital charge per trip.',
      steps: [
        {
          label: 'Convert the capital cost',
          formula: 'C = 6000 \\text{ crore} = 6000 \\times 10^{7} = 6 \\times 10^{10} \\text{ rupees}',
          explanation: 'a crore is ten million, so six thousand crore is six times ten to the power ten rupees.',
        },
        {
          label: 'Convert the expected use',
          formula: 'N = 60 \\text{ million} = 6 \\times 10^{7} \\text{ trips}',
          explanation: 'the lifetime traffic forecast: a light 1.5 million trips a year.',
        },
        {
          label: 'Divide cost by use',
          formula: 't = \\frac{6 \\times 10^{10}}{6 \\times 10^{7}} = 10^{3} = 1000',
          explanation: 'the exponents subtract: ten to the ten over ten to the seven is ten to the three.',
        },
      ],
      result: 'Capital recovery alone costs $t = \\frac{6 \\times 10^{10}}{6 \\times 10^{7}} = 10^{3} = 1000$ rupees a trip — ₹1,000 for the concrete.',
    },
    {
      kind: 'para',
      text: '₹1,000 a trip is only the concrete. Roads must be resurfaced, lit and mended, and upkeep is a cost of use spread over the same trips. Take an assumed maintenance bill of ₹150 crore a year — two and a half per cent of the assumed construction cost. Over the 40-year life that is $40 \\times 150 = 6{,}000$ crore, and the same division by 60 million trips yields another ₹1,000. The user-finance toll is ₹2,000.',
    },
    {
      kind: 'example',
      title: 'The user-finance toll on the assumed expressway',
      steps: [
        'Take the capital: ₹6,000 crore over 60 million trips is ₹1,000 a trip.',
        'Take the upkeep: ₹150 crore a year for 40 years is ₹6,000 crore.',
        'Spread it the same way: another ₹1,000 a trip.',
        'Add the slices: ₹1,000 + ₹1,000 = ₹2,000. Hence a booth that makes users carry the road must charge about ₹2,000 a trip on these assumptions.',
      ],
      answer: '₹2,000 a trip — ₹1,000 of capital recovery plus ₹1,000 of upkeep.',
    },
    {
      kind: 'para',
      text: 'Notice what this arithmetic does not say. It does not say one more car costs ₹2,000 — that claim is the usual muddle, taken apart below. It says the average trip must carry the average bill. Now the other half of the ledger: the queue on the free road.',
    },
    {
      kind: 'heading',
      text: 'The Congestion Price on the Free Alternative',
    },
    {
      kind: 'para',
      text: 'The second case for a toll has nothing to do with the expressway\'s costs; it comes from the road the expressway relieves. Lesson 10.5 priced the congestion externality: one more vehicle on a crowded untolled road imposes delay on everyone behind it, and a zero price never collects it. The old highway beside the expressway is exactly that road.',
    },
    {
      kind: 'derivation',
      title: 'The External Cost of One More Peak Trip',
      statement: 'One extra peak vehicle on a congested highway delays D vehicles by s seconds each; time is worth v rupees per vehicle-hour. Derive the external cost of that trip.',
      steps: [
        {
          label: 'Count the delay',
          formula: '\\text{delay} = D \\times s = 1000 \\times 9 = 9000 \\text{ vehicle-seconds}',
          explanation: 'the extra vehicle makes a thousand journeys each a little slower; the sum is the delay it imposes.',
        },
        {
          label: 'Convert to vehicle-hours',
          formula: 'H = \\frac{9000}{3600} = 2.5 \\text{ vehicle-hours}',
          explanation: 'seconds must meet the unit in which time is valued.',
        },
        {
          label: 'Price the hours',
          formula: 't_{c} = H \\times v = 2.5 \\times 200 = 500',
          explanation: 'at an assumed value of time of ₹200 a vehicle-hour, the externality is ₹500 a trip.',
        },
      ],
      result: 'The congestion externality is $t_{c} = \\frac{D \\times s}{3600} \\times v = 500$ rupees a peak trip — the delay imposed on others.',
    },
    {
      kind: 'formula',
      name: 'The Congestion Toll',
      latex: 't_{c} = \\frac{D \\cdot s}{3600} \\times v',
      note: 'D vehicles delayed by s seconds each, time valued at v rupees per vehicle-hour — the marginal external cost of one more trip.',
    },
    {
      kind: 'para',
      text: 'Notice what ₹500 is not: it charges for nothing the driver consumes. It is the rupee value of the delay her trip imposes on strangers — a classic external cost, transplanted from smoke to traffic. A toll equal to it at the peak is the Pigouvian remedy in its purest form, and it varies by hour and by crowding, as no capital charge will.',
    },
    {
      kind: 'para',
      text: 'Now assemble the corridor\'s full ledger. A peak trip carries three slices: ₹1,000 of capital recovery and ₹1,000 of upkeep on the new road, plus ₹500 of congestion externality, because the corridor is crowded at the peak. Stack them: ₹2,500, as the figure below shows. The ledger says what a trip costs society — the finance charge belongs to the facility, the congestion price to a place and an hour.',
    },
    {
      kind: 'figure',
      caption: 'The assumed corridor\'s cost per trip, stacked. The green slices — capital recovery (₹1,000) and maintenance (₹1,000) — are user finance: they repay the road. The orange slice (₹500) is the congestion externality: it repays the strangers the driver delayed. Two animals, one ledger, ₹2,500 a trip.',
      svg: '<svg viewBox="0 0 840 470" width="100%" role="img" aria-label="Stacked bar of the assumed corridor trip-cost ledger: capital recovery 1000 rupees, maintenance 1000 rupees, congestion externality 500 rupees, total 2500 rupees per trip"><text x="420" y="36" text-anchor="middle" font-size="17" font-weight="600" fill="#1e293b">The assumed corridor: ₹2,500 a trip at the peak</text><text x="420" y="58" text-anchor="middle" font-size="12" fill="#64748b">cost of one trip, stacked — every value assumed</text><text x="42" y="76" font-size="12" fill="#059669">₹ per trip</text><line x1="150" y1="120" x2="350" y2="120" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="150" y1="176" x2="350" y2="176" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="150" y1="232" x2="350" y2="232" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="150" y1="288" x2="350" y2="288" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="150" y1="344" x2="350" y2="344" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="150" y1="80" x2="150" y2="400" stroke="#1e293b" stroke-width="1.5"/><line x1="150" y1="400" x2="810" y2="400" stroke="#1e293b" stroke-width="1.5"/><text x="142" y="404" text-anchor="end" font-size="11" fill="#64748b">0</text><text x="142" y="348" text-anchor="end" font-size="11" fill="#64748b">500</text><text x="142" y="292" text-anchor="end" font-size="11" fill="#64748b">1,000</text><text x="142" y="236" text-anchor="end" font-size="11" fill="#64748b">1,500</text><text x="142" y="180" text-anchor="end" font-size="11" fill="#64748b">2,000</text><text x="142" y="124" text-anchor="end" font-size="11" fill="#64748b">2,500</text><rect x="190" y="288" width="150" height="112" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/><rect x="190" y="176" width="150" height="112" fill="#64748b" stroke="#1e293b" stroke-width="1.4"/><rect x="190" y="120" width="150" height="56" fill="#7c3aed" stroke="#1e293b" stroke-width="1.4"/><text x="265" y="349" text-anchor="middle" font-size="13" fill="#ffffff">₹1,000</text><text x="265" y="237" text-anchor="middle" font-size="13" fill="#ffffff">₹1,000</text><text x="265" y="153" text-anchor="middle" font-size="13" fill="#ffffff">₹500</text><text x="265" y="106" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">Total ₹2,500</text><line x1="340" y1="344" x2="376" y2="344" stroke="#d97706" stroke-width="1.4"/><line x1="340" y1="232" x2="376" y2="232" stroke="#d97706" stroke-width="1.4"/><line x1="340" y1="148" x2="376" y2="148" stroke="#d97706" stroke-width="1.4"/><text x="384" y="340" font-size="13" font-weight="600" fill="#1e293b">Capital recovery — ₹1,000</text><text x="384" y="358" font-size="11.5" fill="#64748b">the concrete, spread over 60 million trips</text><text x="384" y="228" font-size="13" font-weight="600" fill="#1e293b">Maintenance — ₹1,000</text><text x="384" y="246" font-size="11.5" fill="#64748b">₹150 crore a year for 40 years</text><text x="384" y="144" font-size="13" font-weight="600" fill="#1e293b">Congestion externality — ₹500</text><text x="384" y="162" font-size="11.5" fill="#64748b">delay imposed on others at the peak</text><text x="265" y="426" text-anchor="middle" font-size="12" fill="#334155">two green slices are user finance (₹2,000); the orange slice is the externality (₹500)</text></svg>',
    },
    {
      kind: 'formula',
      name: 'The Corridor\'s Full Trip Ledger',
      latex: 't_{full} = \\frac{C}{N} + \\frac{M}{N} + t_{c}',
      note: 'M is the lifetime maintenance bill; the first two terms are user finance, the third a corrective price — only the third varies with the hour.',
    },
    {
      kind: 'example',
      title: 'Peak against off-peak on the assumed corridor',
      steps: [
        'Take the peak trip: ₹1,000 capital + ₹1,000 upkeep + ₹500 externality = ₹2,500.',
        'Take the 3 a.m. trip: the corridor is empty, so the externality slice is ₹0.',
        'Compare: ₹2,500 at the peak, ₹2,000 off-peak — the difference is the congestion slice alone.',
        'Hence only the congestion slice should move with the clock; the finance slices are a recovery problem, not a timing problem.',
      ],
      answer: '₹2,500 at the peak, ₹2,000 off-peak — only the externality slice is a matter of timing.',
    },
    {
      kind: 'heading',
      text: 'Marginal-Cost Honesty: Two Different Animals',
    },
    {
      kind: 'para',
      text: 'The uncomfortable economics cuts against both sides. Once the expressway is built with spare capacity, the marginal cost of one more car is close to zero — a whisper of pavement wear. The ₹2,000 user-finance toll is therefore neither a marginal-cost price nor an externality price; it is a finance charge, and a price above marginal cost excludes drivers whose trips are worth more than they cost — a real deadweight loss. The congestion toll, by contrast, equals a cost the trip actually causes: two different animals, set side by side below.',
    },
    {
      kind: 'figure',
      caption: 'The two cases for a toll. The capital-cost toll (₹2,000 here) is user finance: it recovers sunk cost and can exclude efficient trips. The congestion toll (₹500) is a corrective price: it equals the delay one more trip imposes. Different heights, different justifications.',
      svg: '<svg viewBox="0 0 840 480" width="100%" role="img" aria-label="Two panels compared: the capital-cost toll of 2000 rupees a trip is user finance paying for building and upkeep; the congestion toll of 500 rupees is a corrective price for delay imposed on others"><text x="420" y="34" text-anchor="middle" font-size="17" font-weight="600" fill="#1e293b">Two tolls, two different justifications</text><text x="420" y="56" text-anchor="middle" font-size="12" fill="#64748b">the same booth can be charging one of two different things</text><rect x="30" y="76" width="380" height="330" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><rect x="430" y="76" width="380" height="330" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/><text x="220" y="104" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">CASE 1 — PAY FOR BUILDING</text><text x="620" y="104" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">CASE 2 — PAY FOR CONGESTING</text><rect x="150" y="150" width="100" height="150" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/><text x="200" y="140" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">₹2,000</text><text x="200" y="322" text-anchor="middle" font-size="12.5" fill="#1e293b">user-finance toll</text><line x1="115" y1="300" x2="290" y2="300" stroke="#1e293b" stroke-width="1.5"/><text x="108" y="304" text-anchor="end" font-size="10.5" fill="#64748b">₹0</text><rect x="560" y="262" width="100" height="38" fill="#7c3aed" stroke="#1e293b" stroke-width="1.4"/><text x="610" y="252" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">₹500</text><text x="610" y="322" text-anchor="middle" font-size="12.5" fill="#1e293b">congestion toll</text><line x1="525" y1="300" x2="700" y2="300" stroke="#1e293b" stroke-width="1.5"/><text x="518" y="304" text-anchor="end" font-size="10.5" fill="#64748b">₹0</text><text x="220" y="352" text-anchor="middle" font-size="11.5" fill="#1e293b">pays for the road: capital and upkeep</text><text x="220" y="371" text-anchor="middle" font-size="11.5" fill="#1e293b">recovers sunk cost from its users</text><text x="220" y="390" text-anchor="middle" font-size="11.5" fill="#1e293b">can exclude trips worth more than they cost</text><text x="620" y="352" text-anchor="middle" font-size="11.5" fill="#1e293b">pays for the delay imposed on others</text><text x="620" y="371" text-anchor="middle" font-size="11.5" fill="#1e293b">prices an externality, hour by hour</text><text x="620" y="390" text-anchor="middle" font-size="11.5" fill="#1e293b">charges what the trip causes, no more</text><text x="420" y="446" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">different heights, different logic — a toll policy must know which one it is charging</text></svg>',
    },
    {
      kind: 'para',
      text: 'The distinction decides policy, not vocabulary. If a booth\'s charge is a finance toll, the live questions are about traffic risk and contract design — who bears the bet that the trips materialise. Our corridor needed ₹2,000 a trip precisely because it carries only 1.5 million trips a year; a busy corridor divides the same cost over more trips and needs a smaller booth price. If it is a congestion toll, the only question is whether it equals the marginal external cost and moves with the hour.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One Booth, Two Prices',
      text: 'A toll that repays capital is a finance charge: it can be needed and still too high, pricing trips above marginal cost. A toll equal to the marginal external cost is a corrective price: unwelcome, perhaps, and still exactly right.',
    },
    {
      kind: 'heading',
      text: 'The Financing Register',
    },
    {
      kind: 'para',
      text: 'How do real programmes collect these charges? India\'s national highway network is developed by the National Highways Authority of India (NHAI), the statutory authority created under the National Highways Authority of India Act, 1988, which lets the concession contracts. Its instruments form a recognisable register — the remedy register of this chapter, transplanted to asphalt — described qualitatively.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Toll public-private partnership, typically build-operate-transfer: a concessionaire finances and builds the road, mans the booth for a fixed period, keeps the tolls, and hands the road back; traffic risk sits with the concessionaire.',
        'Annuity model: the authority repays the concessionaire in fixed instalments; tolls, if charged, go to the public side, and traffic risk moves to the public balance sheet.',
        'Shadow toll: the road is free to the driver, and the authority pays the operator per vehicle carried — the price is collected from taxpayers.',
      ],
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Shadow Toll',
      text: 'A toll is said to be a shadow toll if the operator is paid by the authority per vehicle carried while the driver pays nothing at the point of use. Thus the price of use is $0$, met from the budget — a financing instrument that cannot ration a crowd.',
    },
    {
      kind: 'para',
      text: 'For example, the register sorts corridors by how dependable their traffic is:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'A busy intercity trunk with predictable traffic can carry a toll partnership: booth revenue is steady enough to service debt.',
        'A thin regional link cannot — the ₹2,000 arithmetic showed why — and suits an annuity.',
        'A metropolitan bypass whose city refuses a booth can be built under shadow tolls: right for finance, wrong for congestion, since a zero price invites the queue back.',
      ],
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Older Than the Engine',
      text: 'Toll roads predate the motorcar by centuries: Britain\'s turnpike trusts charged stagecoaches by the axle from the seventeenth century until the trusts wound down in the nineteenth. India\'s programme took statutory shape with the National Highways Authority of India Act, 1988. The booth is an old idea; the arithmetic is new.',
    },
    {
      kind: 'heading',
      text: 'The Objections, Told Fairly',
    },
    {
      kind: 'para',
      text: 'Three objections dominate any new booth; each is stated at full strength, then tested.',
    },
    {
      kind: 'para',
      text: 'Objection one: the toll excludes the poor. At full strength: a ₹2,000 charge turns a road built on land taken from everyone into a club for those who can pay, while the poor are sent back to the queue. It does not deny the road is fast; it denies that speed bought with common land may be sold only to the rich.',
    },
    {
      kind: 'para',
      text: 'The tools reply in two steps. First, this is a distributional objection, not an efficiency one — a toll can be efficient and regressive at once. Second, compare alternatives honestly: an untolled crowded road is not free; it rations by waiting, and waiting is also a price — one the poor pay in full. The remedy register\'s answer is compensation, not abolition: charge the efficient price, then handle distribution directly through rebates or passes funded from toll revenue. Removing the price helps the poor only if the queue was helping them — it never was.',
    },
    {
      kind: 'para',
      text: 'Objection two: the toll kills. At full strength: every rupee of the booth price pushes a marginal driver onto the old, undivided highway, where diverted traffic dies in accidents the new road would have prevented. The fee avoided is paid in fatalities.',
    },
    {
      kind: 'para',
      text: 'This is the sharpest objection because it counts an externality on the other side of the ledger. The tools reply: put the diverted traffic\'s accident cost into the calculation — a toll is justified only if what it saves exceeds the accident externality it diverts. The exercise below works a corridor where diversion destroys ₹4 lakh of real value a day to avoid ₹2.5 lakh of toll payments; the optimal booth price may then sit below the finance charge.',
    },
    {
      kind: 'para',
      text: 'Objection three: we pay twice. At full strength: fuel already carries heavy taxes, and a cess on petrol and diesel feeds the Central Road and Infrastructure Fund; tolling the same traveller again for the same journey double-charges for asphalt.',
    },
    {
      kind: 'para',
      text: 'Split the objection along the two cases and it partly dissolves. Against the finance toll it has real force: if general taxation already covers the network\'s capital, charging again for the same concrete is duplicative — the honest defences are two: fuel taxes fall short, or the toll buys a newer, faster, safer corridor. Against the congestion toll it has no force: no fuel tax varies by hour or corridor, so none can price a queue that forms at eight and is gone by ten. Petrol tax pays for asphalt, never the delay one more car causes.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style Handling',
      text: 'Exam-style questions on tolls reward the two-case discipline: name which toll is on the table, state the arithmetic, then test the standard objections — equity, diversion, double taxation — against that case. Marks are lost by defending a finance toll with congestion logic.',
    },
    {
      kind: 'heading',
      text: 'Two Cases, Kept Separate',
    },
    {
      kind: 'para',
      text: 'So the case for toll roads is really two cases. Pay-for-building is user finance: an expressway is excludable and its users the beneficiaries, so a charge of cost divided by trips — ₹1,000 of concrete plus ₹1,000 of upkeep here — makes them carry it; annuity and shadow tolls exist for corridors where that charge is indefensible. Pay-for-congesting is a corrective price: the queue on the untolled alternative is worth ₹500 a peak trip, and a toll equal to it is the chapter\'s oldest remedy.',
    },
    {
      kind: 'para',
      text: 'The two cases answer to different tests. The finance toll answers to a balance sheet: is the charge needed to repay the road, and is the exclusion it causes worth the capital it raises? The congestion toll answers to an externality calculation: does the charge equal the marginal delay cost, hour by hour? Mix them and the letters page lists the confusions: the poor excluded by a finance charge defended as congestion management; safety lost where bondholders set a corrective price; double taxation alleged against an unlabelled finance toll.',
    },
    {
      kind: 'table',
      caption: 'Two tolls compared — the lesson on one card.',
      head: ['Question', 'Capital-cost toll (user finance)', 'Congestion toll (corrective price)'],
      rows: [
        ['What it pays for', 'The road: capital plus upkeep', 'The delay imposed on others'],
        ['How it is set', 'Cost divided by expected trips', 'Vehicles times delay times value of time'],
        ['When traffic grows', 'The charge per trip falls', 'The charge should rise — delay grows'],
        ['Once the bonds are repaid', 'The charge can retire', 'The charge should track the queue'],
        ['The objection that bites', 'Double taxation', 'Equity — needs rebates for the poor'],
      ],
    },
    {
      kind: 'para',
      text: 'That is the chapter\'s last word on failing markets: information, external costs, public goods and congestion each received a price or a register of remedies, and the toll booth holds all of them at once. So when the next expressway opens, ask what the headlines do not: who pays, who gains — and what is this toll for?',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'User-pays principle',
          def: 'The financing rule that the beneficiaries of a facility bear its capital and running costs through the price of using it.',
        },
        {
          term: 'Capital-recovery toll',
          def: 'A toll that spreads a facility\'s capital cost over its expected lifetime trips.',
        },
        {
          term: 'Congestion toll',
          def: 'A corrective price equal to the marginal external cost of one more trip on a crowded road.',
        },
        {
          term: 'Shadow toll',
          def: 'A per-vehicle payment made by the road authority to the operator while the driver pays nothing at the point of use.',
        },
        {
          term: 'Annuity model',
          def: 'A highway contract repaying the concessionaire in fixed instalments, keeping traffic risk public.',
        },
        {
          term: 'NHAI',
          def: 'The National Highways Authority of India, the statutory authority created under the Act of 1988.',
        },
        {
          term: 'Traffic diversion',
          def: 'The shift of trips from a priced facility onto an untolled alternative, typically slower and less safe.',
        },
        {
          term: 'Double-taxation objection',
          def: 'The claim that tolls charge road users twice for infrastructure already financed by fuel and vehicle taxation.',
        },
        {
          term: 'Marginal cost of road use',
          def: 'The cost an extra vehicle causes on an existing road with spare capacity — near zero for pavement, not for congestion.',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'An assumed expressway costs ₹9,000 crore and is expected to carry 90 million trips over its life. Its capital-recovery toll per trip is:',
          options: ['₹1,000', '₹100', '₹10,000', '₹900'],
          answer: 0,
          explain: '₹9,000 crore is $9 \\times 10^{10}$ rupees and 90 million is $9 \\times 10^{7}$ trips, so the toll is $10^{3}$, or ₹1,000. ₹100 divides by 900 million trips, ₹10,000 by 9 million; ₹900 subtracts instead of dividing.',
        },
        {
          q: 'Once an expressway is built and running well within capacity, the marginal cost of one more trip is:',
          options: [
            'equal to the capital-recovery toll',
            'close to zero — a little pavement wear only',
            'equal to the average cost per trip',
            'negative, since the trip adds revenue',
          ],
          answer: 1,
          explain: 'The concrete is sunk; an extra car on a road with spare space uses almost no resources. The capital-recovery toll and the average cost recover past spending — a finance problem, not a marginal one; revenue is a transfer, not a saving.',
        },
        {
          q: 'The congestion externality of one more peak-hour vehicle equals:',
          options: [
            'the driver\'s own time cost',
            'capital cost divided by expected trips',
            'vehicles delayed, times delay each, times value of time',
            'the toll posted at the booth',
          ],
          answer: 2,
          explain: 'Only the delay imposed on others is external: crowd times seconds, converted to hours and priced. The driver\'s own time is private, capital over trips is the finance formula, and the posted toll is what policy chose.',
        },
        {
          q: 'Under a shadow-toll contract, the road\'s operator is paid:',
          options: [
            'by each driver at the booth',
            'by the authority, per vehicle carried, while drivers pay nothing',
            'a fixed annuity that ignores traffic',
            'nothing until the concession ends',
          ],
          answer: 1,
          explain: 'A shadow toll means a zero price at the point of use, with the operator reimbursed per vehicle from the budget. A fixed annuity ignoring traffic is the annuity model; payment at the booth is a toll partnership.',
        },
        {
          q: 'The double-taxation objection — fuel taxes already pay for roads — bites against:',
          options: [
            'the congestion toll, since fuel taxes are too low',
            'the capital-recovery toll, if taxation already covers the network\'s cost',
            'both tolls equally',
            'neither, since fuel taxes are never earmarked',
          ],
          answer: 1,
          explain: 'If taxation already financed the concrete, a finance toll charges twice for the same asset. The congestion toll is untouched: no flat per-litre tax varies with hour or corridor, so no fuel tax prices the queue. Both equally misses the split; neither overstates — fuel cesses do fund road funds.',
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
              q: 'An assumed bypass costs ₹8,000 crore and is expected to carry 32 million trips. (a) Compute the capital-recovery toll per trip. (b) Recompute it if only 20 million trips appear. (c) What does that teach about finance tolls?',
              solution: [
                'Take the first forecast: $8{,}000$ crore is $8 \\times 10^{10}$ rupees, and 32 million is $3.2 \\times 10^{7}$ trips.',
                'Split by dividing: $t = \\frac{8 \\times 10^{10}}{3.2 \\times 10^{7}} = 2.5 \\times 10^{3}$, so ₹2,500 a trip.',
                'Now the thin forecast: $t = \\frac{8 \\times 10^{10}}{2 \\times 10^{7}} = 4 \\times 10^{3}$, or ₹4,000.',
                'So fewer trips mean a higher charge on the same concrete.',
                'Hence uncertain corridors suit annuity or shadow-toll finance.',
              ],
              answer: '₹2,500 at 32 million trips, ₹4,000 at 20 million — the finance toll moves inversely with the traffic forecast.',
            },
            {
              q: 'On an assumed city arterial, one extra evening-peak vehicle delays each of 900 following vehicles by 20 seconds. At ₹120 per vehicle-hour, compute the congestion externality per extra trip and the corrective peak charge.',
              solution: [
                'Take the total delay: $900 \\times 20 = 18{,}000$ vehicle-seconds.',
                'Convert: $\\frac{18000}{3600} = 5$ vehicle-hours.',
                'Price the hours: $5 \\times 120 = 600$.',
                'Check: this is delay imposed on others, not the driver\'s own time — purely external.',
                'Hence a corrective peak charge is about ₹600; anything less under-prices the queue.',
              ],
              answer: '₹600 of externality per extra peak trip, and the corrective charge equals it.',
            },
            {
              q: 'Classify into this lesson\'s two cases: (i) a per-trip booth toll on a new expressway; (ii) a surcharge on cars entering a city core from 8 to 11 a.m.; (iii) an annual motor-vehicle tax paid at registration.',
              solution: [
                'Take (i): the booth toll repays construction and upkeep of one facility — user finance.',
                'Take (ii): the surcharge varies by time and place and targets crowding — a congestion toll, a corrective price.',
                'Take (iii): a flat levy on ownership, untied to any trip or hour — neither case.',
                'Hence only per-use charges are tolls, and only the time-and-place one prices an externality.',
              ],
              answer: '(i) user finance; (ii) congestion toll; (iii) neither — an ownership tax.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'An assumed booth charges ₹250 a trip, and 1,000 trips a day divert to the old road, where each diverted trip causes an assumed extra accident-and-delay cost of ₹400. Compute the daily real cost of diversion, compare it with the toll avoided, and state what follows for the booth price.',
              solution: [
                'Take the diverted volume: $1{,}000$ trips a day.',
                'Multiply by the social cost per diverted trip: $1{,}000 \\times 400 = 4{,}00{,}000$, or ₹4 lakh of real cost a day.',
                'Now the payments avoided: $1{,}000 \\times 250 = 2{,}50{,}000$, or ₹2.5 lakh of toll.',
                'Check the categories: ₹4 lakh is a real loss; ₹2.5 lakh is a transfer to the authority, which society keeps.',
                'So the toll destroys more value than it collects, and the booth price should fall, with the financing gap met from the budget.',
              ],
              answer: '₹4 lakh a day of real cost against ₹2.5 lakh of toll that is a mere transfer — the ₹250 charge overstates what safety justifies.',
              figures: [
                {
                  caption: 'Real diversion cost (₹4 lakh a day) dwarfs the toll revenue avoided (₹2.5 lakh), which is only a transfer.',
                  svg: '<svg viewBox="0 0 560 290" width="100%" role="img" aria-label="Two bars: real diversion cost of 4 lakh rupees a day against toll revenue of 2.5 lakh rupees a day, which is only a transfer"><text x="280" y="30" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">What the ₹250 toll causes, per day (assumed)</text><rect x="120" y="70" width="90" height="150" fill="#dc2626" stroke="#1e293b" stroke-width="1.4"/><text x="165" y="60" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">₹4 lakh</text><text x="165" y="242" text-anchor="middle" font-size="11.5" fill="#1e293b">real diversion cost</text><line x1="100" y1="220" x2="240" y2="220" stroke="#1e293b" stroke-width="1.4"/><text x="94" y="224" text-anchor="end" font-size="10.5" fill="#64748b">₹0</text><rect x="340" y="126" width="90" height="94" fill="#d97706" stroke="#1e293b" stroke-width="1.4"/><text x="385" y="116" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">₹2.5 lakh</text><text x="385" y="242" text-anchor="middle" font-size="11.5" fill="#1e293b">toll revenue (a transfer)</text><line x1="320" y1="220" x2="460" y2="220" stroke="#1e293b" stroke-width="1.4"/><text x="314" y="224" text-anchor="end" font-size="10.5" fill="#64748b">₹0</text><text x="280" y="270" text-anchor="middle" font-size="11" fill="#059669">a real loss of ₹4 lakh outweighs ₹2.5 lakh that merely changes hands</text></svg>',
                },
              ],
            },
            {
              q: 'An assumed 100-km expressway trip burns 8 litres of fuel carrying ₹25 a litre of tax. The corridor\'s ledger is ₹350 a trip — ₹200 capital recovery, ₹100 upkeep, ₹50 congestion externality. Is a ₹350 toll double taxation?',
              solution: [
                'Take the tax per trip: $8 \\times 25 = 200$ rupees.',
                'Compare with the finance slice: ₹200 capital plus ₹100 upkeep is ₹300 — not covered even once.',
                'Check the corrective slice: the ₹50 externality varies by hour and corridor; a per-litre tax varies by neither.',
                'Add the caveat: fuel taxes also finance the rest of the network, so this is illustrative.',
                'Hence the objection targets the finance toll alone.',
              ],
              answer: '₹200 of fuel tax does not even cover the ₹300 finance slice once — scrutinise the finance toll, never the congestion slice.',
            },
            {
              q: 'A minister announces that the expressway\'s bonds are fully repaid and orders the toll abolished from Monday. Using the two-case distinction, give the analyst\'s reply in steps.',
              solution: [
                'Take the finance case: the capital-recovery slice has done its job — the minister is right about the booth as financing.',
                'Take the congestion case: the corridor still queues at the peak, and abolition sets the peak price at zero exactly when crowding returns — an unpriced ₹500 externality on this arithmetic.',
                'Now state the policy: replace the finance toll with a time-varying congestion toll — zero at 3 a.m., the externality price at the peak.',
                'Check equity: rebates should be a budget transfer, not an unpriced queue rationing by waiting.',
                'Hence: retire the charge for building, keep a charge for congesting.',
              ],
              answer: 'Retire the capital toll; keep or introduce a peak-hour congestion toll; handle equity by explicit rebates.',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter10: Chapter = {
  number: 10,
  slug: 'market-failure-and-information',
  title: 'Market Failure and Information',
  summary:
    'Externalities priced — Pigouvian taxes and Coase’s bargaining; public goods with the free-rider honesty; the information register — adverse selection and moral hazard with Akerlof’s lemons named; and the failure remedies’ government register priced honestly.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5, lesson6],
}
